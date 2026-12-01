package com.zeta.voicecall;

import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioManager;
import android.media.AudioRecord;
import android.media.AudioTrack;
import android.media.MediaRecorder;
import android.media.audiofx.AcousticEchoCanceler;
import android.media.audiofx.NoiseSuppressor;

import com.twilio.voice.AudioDevice;
import com.twilio.voice.AudioDeviceContext;

import java.nio.ByteBuffer;
import java.nio.ByteOrder;

/**
 * Twilio audio device that captures the microphone, runs it through
 * {@link VoiceMorph} and hands the changed audio to Twilio. The caller on the
 * other end only ever hears the shifted voice; playback of their voice is untouched.
 *
 * Format is 16 kHz mono PCM16 in 10 ms frames.
 */
public class VoiceChangerAudioDevice implements AudioDevice {
    private static final int SAMPLE_RATE = 16000;
    private static final int FRAME_SAMPLES = SAMPLE_RATE / 100; // 10 ms
    private static final int FRAME_BYTES = FRAME_SAMPLES * 2;

    private final VoiceMorph morph = new VoiceMorph();

    private AudioRecord record;
    private AudioTrack track;
    private AcousticEchoCanceler aec;
    private NoiseSuppressor ns;
    private volatile boolean capturing;
    private volatile boolean rendering;
    private Thread captureThread;
    private Thread renderThread;

    /** Takes effect immediately, even mid-call. */
    public void setVoice(float targetHz, float formantRatio) {
        morph.setTarget(targetHz, formantRatio);
    }

    public void setStyle(float pitchVariation, float breathiness, float brightness) {
        morph.setStyle(pitchVariation, breathiness, brightness);
    }

    // ---- capture (microphone -> shifter -> Twilio) -------------------------------------

    @Override
    public com.twilio.voice.AudioFormat getCapturerFormat() {
        return new com.twilio.voice.AudioFormat(
                com.twilio.voice.AudioFormat.AUDIO_SAMPLE_RATE_16000, 1);
    }

    @Override
    public boolean onInitCapturer() {
        int min = AudioRecord.getMinBufferSize(SAMPLE_RATE,
                AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT);
        int size = Math.max(min * 2, FRAME_BYTES * 8);
        try {
            record = new AudioRecord(MediaRecorder.AudioSource.VOICE_COMMUNICATION,
                    SAMPLE_RATE, AudioFormat.CHANNEL_IN_MONO,
                    AudioFormat.ENCODING_PCM_16BIT, size);
        } catch (SecurityException e) {
            return false; // RECORD_AUDIO not granted
        }
        if (record.getState() != AudioRecord.STATE_INITIALIZED) {
            record.release();
            record = null;
            return false;
        }
        if (AcousticEchoCanceler.isAvailable()) {
            aec = AcousticEchoCanceler.create(record.getAudioSessionId());
            if (aec != null) aec.setEnabled(true);
        }
        if (NoiseSuppressor.isAvailable()) {
            ns = NoiseSuppressor.create(record.getAudioSessionId());
            if (ns != null) ns.setEnabled(true);
        }
        return true;
    }

    @Override
    public boolean onStartCapturing(final AudioDeviceContext context) {
        if (record == null) return false;
        record.startRecording();
        capturing = true;
        captureThread = new Thread(() -> {
            android.os.Process.setThreadPriority(android.os.Process.THREAD_PRIORITY_URGENT_AUDIO);
            ByteBuffer bytes = ByteBuffer.allocateDirect(FRAME_BYTES).order(ByteOrder.LITTLE_ENDIAN);
            short[] pcm = new short[FRAME_SAMPLES];
            while (capturing) {
                bytes.clear();
                int read = record.read(bytes, FRAME_BYTES);
                if (read != FRAME_BYTES) continue;
                bytes.rewind();
                bytes.asShortBuffer().get(pcm);
                morph.process(pcm, FRAME_SAMPLES);
                bytes.rewind();
                bytes.asShortBuffer().put(pcm);
                bytes.rewind();
                AudioDevice.audioDeviceWriteCaptureData(context, bytes);
            }
        }, "voice-capture");
        captureThread.start();
        return true;
    }

    @Override
    public boolean onStopCapturing() {
        capturing = false;
        join(captureThread);
        captureThread = null;
        if (record != null) {
            try { record.stop(); } catch (IllegalStateException ignored) { }
            record.release();
            record = null;
        }
        if (aec != null) { aec.release(); aec = null; }
        if (ns != null) { ns.release(); ns = null; }
        return true;
    }

    // ---- render (Twilio -> speaker, unchanged) -----------------------------------------

    @Override
    public com.twilio.voice.AudioFormat getRendererFormat() {
        return new com.twilio.voice.AudioFormat(
                com.twilio.voice.AudioFormat.AUDIO_SAMPLE_RATE_16000, 1);
    }

    @Override
    public boolean onInitRenderer() {
        int min = AudioTrack.getMinBufferSize(SAMPLE_RATE,
                AudioFormat.CHANNEL_OUT_MONO, AudioFormat.ENCODING_PCM_16BIT);
        int size = Math.max(min, FRAME_BYTES * 8);
        track = new AudioTrack.Builder()
                .setAudioAttributes(new AudioAttributes.Builder()
                        .setUsage(AudioAttributes.USAGE_VOICE_COMMUNICATION)
                        .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                        .build())
                .setAudioFormat(new AudioFormat.Builder()
                        .setSampleRate(SAMPLE_RATE)
                        .setChannelMask(AudioFormat.CHANNEL_OUT_MONO)
                        .setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                        .build())
                .setBufferSizeInBytes(size)
                .setTransferMode(AudioTrack.MODE_STREAM)
                .build();
        return track.getState() == AudioTrack.STATE_INITIALIZED;
    }

    @Override
    public boolean onStartRendering(final AudioDeviceContext context) {
        if (track == null) return false;
        track.play();
        rendering = true;
        renderThread = new Thread(() -> {
            android.os.Process.setThreadPriority(android.os.Process.THREAD_PRIORITY_URGENT_AUDIO);
            ByteBuffer bytes = ByteBuffer.allocateDirect(FRAME_BYTES);
            while (rendering) {
                bytes.clear();
                AudioDevice.audioDeviceReadRenderData(context, bytes);
                bytes.rewind();
                track.write(bytes, FRAME_BYTES, AudioTrack.WRITE_BLOCKING);
            }
        }, "voice-render");
        renderThread.start();
        return true;
    }

    @Override
    public boolean onStopRendering() {
        rendering = false;
        join(renderThread);
        renderThread = null;
        if (track != null) {
            try { track.stop(); } catch (IllegalStateException ignored) { }
            track.release();
            track = null;
        }
        return true;
    }

    private static void join(Thread t) {
        if (t == null) return;
        try { t.join(500); } catch (InterruptedException ignored) { Thread.currentThread().interrupt(); }
    }
}
