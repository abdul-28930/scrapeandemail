package com.zeta.voicecall;

/**
 * Real-time streaming pitch shifter (two crossfaded, moving delay-line taps).
 *
 * Because the read taps play the signal back at a different speed, formants move
 * together with pitch. That is what we want here: a lower setting also makes the
 * voice sound "bigger" and a higher one "smaller", which reads as male/female.
 *
 * Latency is about half the window (~15 ms with the default 30 ms window).
 * Pure Java, no Android dependencies, so it can be unit tested on a plain JVM.
 */
public final class PitchShifter {
    private static final int BUF = 4096; // power of two, must exceed window + 2
    private static final int MASK = BUF - 1;

    private final float[] buf = new float[BUF];
    private final float windowSamples;
    private int w = 0;
    private float phase = 0f;
    private volatile float ratio = 1f;

    public PitchShifter(int sampleRate, float windowMs) {
        this.windowSamples = sampleRate * windowMs / 1000f;
        if (windowSamples + 2 >= BUF) {
            throw new IllegalArgumentException("window too long");
        }
    }

    /** Positive = higher voice, negative = lower voice. 12 = one octave. */
    public void setSemitones(float semitones) {
        ratio = (float) Math.pow(2.0, semitones / 12.0);
    }

    /** Processes {@code n} 16-bit samples in place. */
    public void process(short[] pcm, int n) {
        final float step = (ratio - 1f) / windowSamples;
        for (int i = 0; i < n; i++) {
            buf[w] = pcm[i];

            float p1 = phase;
            float p2 = phase + 0.5f;
            if (p2 >= 1f) p2 -= 1f;

            float y = tap(p1) * hann(p1) + tap(p2) * hann(p2);

            phase -= step;
            if (phase < 0f) phase += 1f;
            else if (phase >= 1f) phase -= 1f;

            w = (w + 1) & MASK;

            if (y > 32767f) y = 32767f;
            else if (y < -32768f) y = -32768f;
            pcm[i] = (short) y;
        }
    }

    private float tap(float p) {
        float readPos = w - (p * windowSamples + 1f);
        int i0 = (int) Math.floor(readPos);
        float frac = readPos - i0;
        float a = buf[i0 & MASK];
        float b = buf[(i0 + 1) & MASK];
        return a + (b - a) * frac;
    }

    private static float hann(float p) {
        return 0.5f - 0.5f * (float) Math.cos(2.0 * Math.PI * p);
    }
}
