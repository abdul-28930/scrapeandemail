package com.zeta.voicecall;

import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioRecord;
import android.media.AudioTrack;
import android.media.MediaRecorder;

/**
 * Offline voice test, no phone call or Twilio needed: records a few seconds from the
 * microphone, then plays back the original followed by the changed voice, using the
 * same {@link VoiceMorph} as real calls.
 */
public final class VoiceTester {
    public interface Callback {
        void onStatus(String status);
        void onDone(String errorOrNull);
    }

    private static final int SAMPLE_RATE = 16000;
    private static final int FRAME = 160;
    private static final int SECONDS = 5;

    private VoiceTester() { }

    /** Runs on its own thread; callbacks arrive on that thread. */
    /** values: target Hz, formant ratio, pitch variation, breathiness, brightness. */
    public static void run(final float[] values, final Callback cb) {
        new Thread(() -> {
            try {
                cb.onStatus("Speak now for " + SECONDS + " seconds...");
                short[] original = record(SECONDS);

                short[] changed = original.clone();
                VoiceMorph shifter = new VoiceMorph();
                shifter.setTarget(values[0], values[1]);
                shifter.setStyle(values[2], values[3], values[4]);
                short[] frame = new short[FRAME];
                for (int i = 0; i + FRAME <= changed.length; i += FRAME) {
                    System.arraycopy(changed, i, frame, 0, FRAME);
                    shifter.process(frame, FRAME);
                    System.arraycopy(frame, 0, changed, i, FRAME);
                }

                cb.onStatus("Playing your original voice...");
                play(original);
                Thread.sleep(400);
                cb.onStatus("Playing the CHANGED voice (what customers hear)...");
                play(changed);
                cb.onDone(null);
            } catch (SecurityException e) {
                cb.onDone("Microphone permission is needed");
            } catch (Exception e) {
                cb.onDone("Test failed: " + e.getMessage());
            }
        }, "voice-test").start();
    }

    private static short[] record(int seconds) {
        int total = SAMPLE_RATE * seconds;
        int min = AudioRecord.getMinBufferSize(SAMPLE_RATE,
                AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT);
        AudioRecord rec = new AudioRecord(MediaRecorder.AudioSource.MIC, SAMPLE_RATE,
                AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT,
                Math.max(min * 2, FRAME * 16));
        if (rec.getState() != AudioRecord.STATE_INITIALIZED) {
            rec.release();
            throw new IllegalStateException("microphone unavailable");
        }
        short[] out = new short[total];
        try {
            rec.startRecording();
            int got = 0;
            while (got < total) {
                int n = rec.read(out, got, Math.min(FRAME * 4, total - got));
                if (n <= 0) throw new IllegalStateException("microphone read failed");
                got += n;
            }
        } finally {
            try { rec.stop(); } catch (IllegalStateException ignored) { }
            rec.release();
        }
        return out;
    }

    private static void play(short[] pcm) {
        AudioTrack track = new AudioTrack.Builder()
                .setAudioAttributes(new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_MEDIA)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                        .build())
                .setAudioFormat(new AudioFormat.Builder()
                        .setSampleRate(SAMPLE_RATE)
                        .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                        .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                        .build())
                .setBufferSizeInBytes(pcm.length * 2)
                .setTransferMode(AudioTrack.MODE_STATIC)
                .build();
        try {
            track.write(pcm, 0, pcm.length);
            track.play();
            long ms = pcm.length * 1000L / SAMPLE_RATE;
            Thread.sleep(ms + 200);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        } finally {
            track.release();
        }
    }
}
