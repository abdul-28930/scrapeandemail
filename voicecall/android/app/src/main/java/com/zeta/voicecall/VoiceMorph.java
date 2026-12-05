package com.zeta.voicecall;

/**
 * Real-time voice morpher: changes pitch and formants (vocal-tract resonances)
 * independently, so a voice sounds like a different speaker rather than just
 * "sped up" or "slowed down".
 *
 * Technique: pitch-synchronous overlap-add (PSOLA), with improvements taken from the
 * voice-gender-conversion literature (Praat "Change gender", Childers' scaling factors,
 * TD-PSOLA pitch-mark studies):
 *
 *  - Target-pitch mapping: the speaker's running median pitch is tracked and every pitch
 *    value is multiplied by targetMedian / speakerMedian, like Praat's "new pitch median".
 *    Different speakers therefore land on the same target pitch.
 *  - Pitch marks are placed on a low-passed copy of the signal (formant ringing removed)
 *    with a fixed polarity, and are phase-locked from cycle to cycle. Voiced sections
 *    stay voiced across short tracker dips (hysteresis), because dropped or misplaced marks
 *    are the main cause of rough/buzzy PSOLA output.
 *  - Grains are resampled by the formant ratio (moves the spectral envelope independently).
 *  - Unvoiced sounds and silence are passed through unchanged.
 *
 * 16 kHz mono. Latency is about 64 ms. Pure Java, no Android dependencies.
 */
public final class VoiceMorph {
    public static final int SAMPLE_RATE = 16000;

    private static final int RING = 8192;
    private static final int MASK = RING - 1;
    private static final int MIN_LAG = 40;      // 400 Hz
    private static final int MAX_LAG = 200;     // 80 Hz
    private static final int YIN_WIN = 240;
    private static final int UNVOICED_T = 96;
    private static final int NEED = 280;        // lookahead (samples) before a grain can be built
    private static final int LATENCY = 1024;    // samples held back so output is always final
    private static final float VOICED_START = 0.30f;
    private static final float VOICED_KEEP = 0.45f;   // hysteresis: easier to stay voiced
    private static final float SILENCE_RMS = 40f;
    private static final float LP_COEF = 0.24f;       // one-pole low-pass, about 700 Hz at 16 kHz

    // pitch statistics (running median of voiced pitch, in Hz)
    private static final int HIST_MIN_HZ = 50;
    private static final int HIST_BINS = 450;
    private static final int WARMUP_GRAINS = 60;

    private final float[] in = new float[RING];
    private final float[] lp = new float[RING];
    private final float[] out = new float[RING];
    private final float[] wgt = new float[RING];
    private final float[] diff = new float[MAX_LAG + 1];
    private final float[] cmnd = new float[MAX_LAG + 1];
    private final float[] hist = new float[HIST_BINS];

    private long inPos = 0;
    private long outPos = -LATENCY;
    private long nextTs = 0;
    private float lp1 = 0f;

    private float lastT = 100f;
    private boolean lastVoiced = false;
    private boolean hadEpoch = false;
    private long lastEpoch = 0;
    private float polarity = 1f;

    private float histTotal = 0f;
    private int voicedGrains = 0;
    private float pSmooth = -1f;

    private volatile float fixedPitchRatio = 1f;
    private volatile float formantRatio = 1f;
    private volatile float targetHz = 0f;

    // style (all applied to the output)
    private volatile float pitchRange = 1f;   // 1 = natural intonation, >1 = more expressive
    private volatile float breathiness = 0f;  // 0..1 aspiration noise
    private volatile float brightness = 0f;   // -0.5..+1 high-frequency tilt

    // post-processing state
    private float hpPrevIn = 0f, hpPrevOut = 0f;
    private float envFollow = 0f;
    private float noiseLp = 0f;
    private float shelfLp = 0f;
    private int rng = 12345;

    /** Counts samples that had to be emitted before they were final (should stay 0). */
    public int underruns = 0;

    /**
     * Fixed-shift mode. semitones: +12 = one octave up. formantRatio: &gt;1 = smaller vocal tract
     * (brighter, more female), &lt;1 = bigger (deeper, more male).
     */
    public void setParams(float semitones, float formantRatio) {
        this.targetHz = 0f;
        this.fixedPitchRatio = clampPitch((float) Math.pow(2.0, semitones / 12.0));
        this.formantRatio = clampFormant(formantRatio);
    }

    /**
     * Target-pitch mode (recommended): the speaker's median pitch is learned while they talk and
     * mapped onto {@code targetHz}. Typical targets: male ~120-135 Hz, female ~200-220 Hz.
     */
    public void setTarget(float targetHz, float formantRatio) {
        this.targetHz = Math.max(70f, Math.min(320f, targetHz));
        this.formantRatio = clampFormant(formantRatio);
        this.pSmooth = -1f; // re-seed from the new target
    }

    /**
     * Style controls that make the result sound more natural/feminine or masculine.
     * @param range   pitch variation: 1 = as the speaker, 1.3 = more expressive (typical female), 0.8 = flatter
     * @param breath  0..1 airy aspiration noise (female voices are usually breathier)
     * @param bright  -0.5..+1 high-frequency tilt (positive = brighter, thinner; negative = warmer, darker)
     */
    public void setStyle(float range, float breath, float bright) {
        this.pitchRange = Math.max(0.4f, Math.min(2.0f, range));
        this.breathiness = Math.max(0f, Math.min(1f, breath));
        this.brightness = Math.max(-0.5f, Math.min(1.5f, bright));
    }

    /** Pitch the tracker currently believes the speaker has (Hz), or 0 while still learning. */
    public float speakerMedianHz() {
        return voicedGrains >= WARMUP_GRAINS ? medianHz() : 0f;
    }

    private static float clampPitch(float p) { return Math.max(0.5f, Math.min(2.0f, p)); }

    private static float clampFormant(float f) { return Math.max(0.75f, Math.min(1.5f, f)); }

    /** Processes {@code n} 16-bit samples in place. */
    public void process(short[] pcm, int n) {
        for (int i = 0; i < n; i++) {
            float x = pcm[i];
            in[(int) ((inPos + i) & MASK)] = x;
            lp1 += LP_COEF * (x - lp1);
            lp[(int) ((inPos + i) & MASK)] = lp1;
        }
        inPos += n;

        final float f = formantRatio;
        while (nextTs + NEED <= inPos) {
            nextTs += placeGrain(nextTs, f);
        }

        final long finalBefore = nextTs - 300; // nothing placed later can touch earlier samples
        for (int i = 0; i < n; i++) {
            long idx = outPos + i;
            if (idx < 0) {
                pcm[i] = 0;
                continue;
            }
            if (idx >= finalBefore) underruns++;
            int k = (int) (idx & MASK);
            float w = wgt[k];
            float y = w > 1e-3f ? out[k] / w : 0f;
            out[k] = 0f;
            wgt[k] = 0f;
            y = postProcess(y);
            if (y > 32767f) y = 32767f;
            else if (y < -32768f) y = -32768f;
            pcm[i] = (short) y;
        }
        outPos += n;
    }

    // ---- internals ---------------------------------------------------------------------

    /** Low-cut (rumble), breathiness (noise that follows the voice level) and brightness tilt. */
    private float postProcess(float x) {
        // gentle 90 Hz high-pass removes chest rumble / DC
        float hp = 0.965f * (hpPrevOut + x - hpPrevIn);
        hpPrevIn = x;
        hpPrevOut = hp;
        float y = hp;

        float breath = breathiness;
        if (breath > 0f) {
            envFollow += 0.003f * (Math.abs(y) - envFollow);   // ~20 ms voice-level follower
            rng = rng * 1664525 + 1013904223;
            float white = (rng >> 8) * (1f / 8388608f);          // roughly -1..1
            noiseLp += 0.45f * (white - noiseLp);
            float airy = white - noiseLp;                        // high-passed noise, above ~1.2 kHz
            y += breath * 1.4f * envFollow * airy;
        }

        float bright = brightness;
        shelfLp += 0.6f * (y - shelfLp);                          // low band below ~2.4 kHz
        if (bright != 0f) {
            y += bright * (y - shelfLp);                          // boost/cut what is above it
        }
        return y;
    }

    private int placeGrain(long ts, float f) {
        float rms = rms(ts - 128, 256);
        float t = 0f;
        boolean voiced = false;
        if (rms > SILENCE_RMS) {
            t = estimatePeriod(ts, lastVoiced ? VOICED_KEEP : VOICED_START);
            voiced = t > 0f;
        }

        if (!voiced) {
            lastVoiced = false;
            hadEpoch = false;
            addGrain(ts, ts, UNVOICED_T, 1f, false);
            return UNVOICED_T;
        }

        // Smooth small wobble; take big changes (new note, correction) straight away.
        if (lastVoiced && Math.abs(t - lastT) < 0.15f * lastT) {
            lastT = 0.5f * lastT + 0.5f * t;
        } else {
            lastT = t;
        }
        lastVoiced = true;
        int period = Math.round(lastT);

        float inputHz = SAMPLE_RATE / lastT;
        recordPitch(inputHz);
        float p = pitchRatio(inputHz);

        // Phase-locked pitch marks on the low-passed signal, fixed polarity.
        long centre;
        if (!hadEpoch) {
            centre = initialEpoch(ts, period / 2);
        } else {
            long steps = Math.max(0, Math.round((double) (ts - lastEpoch) / lastT));
            long predicted = lastEpoch + Math.round(steps * lastT);
            centre = peakNear(predicted, Math.max(2, period / 8));
        }
        lastEpoch = centre;
        hadEpoch = true;

        addGrain(ts, centre, period, f, true);
        return Math.max(1, Math.round(period / p));
    }

    /** Output/input pitch ratio for the current grain. */
    private float pitchRatio(float inputHz) {
        if (targetHz <= 0f) {
            return fixedPitchRatio;
        }
        float assumedMedian = targetHz >= 165f ? 120f : 210f; // used until the real median is known
        boolean known = voicedGrains >= WARMUP_GRAINS;
        float median = known ? medianHz() : assumedMedian;
        float desired = clampPitch(targetHz / median);
        if (pSmooth < 0f) pSmooth = desired;
        pSmooth += 0.02f * (desired - pSmooth); // glide, so there are no audible jumps

        // Praat-style pitch range: newPitch = target * (pitch / median)^range
        float p = pSmooth;
        float range = pitchRange;
        if (range != 1f) {
            float rel = Math.max(0.5f, Math.min(2.0f, inputHz / median));
            p *= (float) Math.pow(rel, range - 1f);
        }
        return clampPitch(p);
    }

    private void recordPitch(float hz) {
        int bin = Math.round(hz) - HIST_MIN_HZ;
        if (bin < 0 || bin >= HIST_BINS) return;
        for (int i = 0; i < HIST_BINS; i++) hist[i] *= 0.999f; // roughly the last few seconds
        histTotal = histTotal * 0.999f + 1f;
        hist[bin] += 1f;
        // tolerate off-by-one in the tracker
        if (bin > 0) hist[bin - 1] += 0.25f;
        if (bin < HIST_BINS - 1) hist[bin + 1] += 0.25f;
        histTotal += 0.5f;
        voicedGrains++;
    }

    private float medianHz() {
        float half = histTotal * 0.5f, acc = 0f;
        for (int i = 0; i < HIST_BINS; i++) {
            acc += hist[i];
            if (acc >= half) return i + HIST_MIN_HZ;
        }
        return 150f;
    }

    private long initialEpoch(long around, int half) {
        float max = -Float.MAX_VALUE, min = Float.MAX_VALUE;
        for (int d = -half; d <= half; d++) {
            float v = lp[(int) ((around + d) & MASK)];
            if (v > max) max = v;
            if (v < min) min = v;
        }
        polarity = Math.abs(min) > Math.abs(max) ? -1f : 1f;
        return peakNear(around, half);
    }

    /** Overlap-adds one grain of 2*period input samples, resampled by f, centred at output time ts. */
    private void addGrain(long ts, long centre, int period, float f, boolean resample) {
        float ratio = resample ? f : 1f;
        int len = Math.round(2f * period / ratio);
        if (len < 4) return;
        long start = ts - len / 2;
        float srcStart = (float) (centre - period);
        for (int k = 0; k < len; k++) {
            float src = srcStart + k * ratio;
            int i0 = (int) Math.floor(src);
            float frac = src - i0;
            float a = in[i0 & MASK];
            float b = in[(i0 + 1) & MASK];
            float x = a + (b - a) * frac;
            float w = 0.5f - 0.5f * (float) Math.cos(2.0 * Math.PI * (k + 0.5f) / len);
            int o = (int) ((start + k) & MASK);
            out[o] += x * w;
            wgt[o] += w;
        }
    }

    private long peakNear(long around, int half) {
        long best = around;
        float bv = -Float.MAX_VALUE;
        for (int d = -half; d <= half; d++) {
            float v = polarity * lp[(int) ((around + d) & MASK)];
            if (v > bv) {
                bv = v;
                best = around + d;
            }
        }
        return best;
    }

    private float rms(long from, int n) {
        double s = 0;
        for (int i = 0; i < n; i++) {
            float v = in[(int) ((from + i) & MASK)];
            s += v * v;
        }
        return (float) Math.sqrt(s / n);
    }

    /** YIN pitch period around time {@code c}; returns 0 when the frame is not voiced. */
    private float estimatePeriod(long c, float threshold) {
        long s = c - 200;
        for (int tau = 1; tau <= MAX_LAG; tau++) {
            double d = 0;
            for (int j = 0; j < YIN_WIN; j++) {
                float a = in[(int) ((s + j) & MASK)];
                float b = in[(int) ((s + j + tau) & MASK)];
                float e = a - b;
                d += e * e;
            }
            diff[tau] = (float) d;
        }
        double running = 0;
        cmnd[0] = 1f;
        for (int tau = 1; tau <= MAX_LAG; tau++) {
            running += diff[tau];
            cmnd[tau] = running > 0 ? (float) (diff[tau] * tau / running) : 1f;
        }
        int bestTau = -1;
        float bestVal = 1f;
        for (int tau = MIN_LAG; tau <= MAX_LAG; tau++) {
            if (cmnd[tau] < 0.15f) {
                while (tau + 1 <= MAX_LAG && cmnd[tau + 1] < cmnd[tau]) tau++;
                bestTau = tau;
                bestVal = cmnd[tau];
                break;
            }
            if (cmnd[tau] < bestVal) {
                bestVal = cmnd[tau];
                bestTau = tau;
            }
        }
        if (bestTau < 0 || bestVal > threshold) return 0f;
        // parabolic refinement
        if (bestTau > MIN_LAG && bestTau < MAX_LAG) {
            float a = cmnd[bestTau - 1], b = cmnd[bestTau], cc = cmnd[bestTau + 1];
            float den = a - 2 * b + cc;
            if (Math.abs(den) > 1e-9f) {
                float shift = 0.5f * (a - cc) / den;
                if (shift > -1f && shift < 1f) return bestTau + shift;
            }
        }
        return bestTau;
    }
}
