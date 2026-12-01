package com.zeta.voicecall;

/**
 * Real-time voice morpher: changes pitch and formants (vocal-tract resonances)
 * independently, which is what makes a voice sound like a different speaker rather
 * than just "sped up" or "slowed down".
 *
 * Technique: pitch-synchronous overlap-add (PSOLA).
 *  - A YIN-style tracker finds the pitch period T of the input.
 *  - Short grains (2 periods, Hann-windowed) are cut out around pitch peaks.
 *  - Each grain is resampled by the formant ratio (this moves the spectral envelope
 *    without touching the excitation) and re-placed on a new grid of spacing T/pitchRatio
 *    (this sets the output pitch).
 *  - Unvoiced sounds (s, f, breath) and silence are passed through unchanged.
 *
 * 16 kHz mono. Latency is about 55 ms. Pure Java, no Android dependencies.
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
    private static final int LATENCY = 960;     // samples held back so output is always final
    private static final float VOICED_THRESHOLD = 0.30f;
    private static final float SILENCE_RMS = 40f;

    private final float[] in = new float[RING];
    private final float[] out = new float[RING];
    private final float[] wgt = new float[RING];
    private final float[] diff = new float[MAX_LAG + 1];
    private final float[] cmnd = new float[MAX_LAG + 1];

    private long inPos = 0;
    private long outPos = -LATENCY;
    private long nextTs = 0;
    private float lastT = 100f;
    private boolean lastVoiced = false;
    private boolean hadEpoch = false;
    private long lastEpoch = 0;

    private volatile float pitchRatio = 1f;
    private volatile float formantRatio = 1f;

    /** Counts samples that had to be emitted before they were final (should stay 0). */
    public int underruns = 0;

    /** semitones: +12 = one octave up. formantRatio: &gt;1 = smaller vocal tract (brighter), &lt;1 = bigger (deeper). */
    public void setParams(float semitones, float formantRatio) {
        float p = (float) Math.pow(2.0, semitones / 12.0);
        this.pitchRatio = Math.max(0.6f, Math.min(1.8f, p));
        this.formantRatio = Math.max(0.75f, Math.min(1.35f, formantRatio));
    }

    /** Processes {@code n} 16-bit samples in place. */
    public void process(short[] pcm, int n) {
        for (int i = 0; i < n; i++) {
            in[(int) ((inPos + i) & MASK)] = pcm[i];
        }
        inPos += n;

        final float p = pitchRatio;
        final float f = formantRatio;
        while (nextTs + NEED <= inPos) {
            nextTs += placeGrain(nextTs, p, f);
        }

        final long finalBefore = nextTs - 280; // nothing placed later can touch earlier samples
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
            if (y > 32767f) y = 32767f;
            else if (y < -32768f) y = -32768f;
            pcm[i] = (short) y;
        }
        outPos += n;
    }

    // ---- internals ---------------------------------------------------------------------

    private int placeGrain(long ts, float p, float f) {
        float rms = rms(ts - 128, 256);
        float t = 0f;
        boolean voiced = false;
        if (rms > SILENCE_RMS) {
            t = estimatePeriod(ts);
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

        // Keep grains phase-locked: after the first peak, predict the next epoch one or more
        // periods later and only refine it a little, so every grain is cut at the same point
        // of the voice cycle (otherwise output pulses alternate and sound rough).
        long centre;
        if (!hadEpoch) {
            centre = peakNear(ts, period / 2);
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
            float v = in[(int) ((around + d) & MASK)];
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
    private float estimatePeriod(long c) {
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
        if (bestTau < 0 || bestVal > VOICED_THRESHOLD) return 0f;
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
