package com.zeta.voicecall;

import android.Manifest;
import android.app.Activity;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.media.AudioManager;
import android.os.Bundle;
import android.view.View;
import android.widget.AdapterView;
import android.widget.ArrayAdapter;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.SeekBar;
import android.widget.Spinner;
import android.widget.TextView;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;

public class MainActivity extends Activity {
    /** Voice is ALWAYS changed; there is deliberately no "off" choice. */
    private static final String[] PRESET_NAMES = {
            "Female \u2192 Male (natural)", "Female \u2192 Male (deeper)",
            "Male \u2192 Female (natural)", "Male \u2192 Female (higher)", "Custom"};
    // Per preset: target pitch Hz (the app learns the speaker's own pitch and maps it onto this),
    // formant ratio (<1 deeper/bigger body, >1 brighter/smaller), pitch variation (1 = as spoken,
    // >1 more expressive), breathiness 0..1, brightness -0.5..+1.5.
    // Values follow the voice-gender-conversion literature; fine-tune with the sliders.
    private static final float[][] PRESETS = {
            {125f, 0.85f, 1.00f, 0.00f, -0.20f},
            {110f, 0.80f, 0.90f, 0.00f, -0.30f},
            {200f, 1.20f, 1.25f, 0.25f, 0.40f},
            {225f, 1.28f, 1.35f, 0.30f, 0.50f},
            {150f, 1.00f, 1.00f, 0.00f, 0.00f}};
    private static final int CUSTOM = 4;

    private static final String[] SLIDER_NAMES = {
            "Target pitch", "Voice body (formants)", "Pitch variation", "Breathiness", "Brightness"};
    private static final float[] SLIDER_MIN = {80f, 0.75f, 0.5f, 0f, -0.5f};
    private static final float[] SLIDER_STEP = {1f, 0.01f, 0.05f, 0.01f, 0.05f};
    private static final int[] SLIDER_MAX = {200, 75, 30, 100, 40};

    private final VoiceChangerAudioDevice audio = new VoiceChangerAudioDevice();
    private final CallProvider provider = createProvider();

    private EditText serverUrl, apiKey, number;
    private final SeekBar[] bars = new SeekBar[SLIDER_NAMES.length];
    private final TextView[] labels = new TextView[SLIDER_NAMES.length];
    private boolean updatingFromPreset;
    private Button callButton;
    private TextView status;
    private SharedPreferences prefs;
    private AudioManager audioManager;
    private int previousAudioMode;

    /** Swap the backend here (Twilio today). */
    static CallProvider createProvider() {
        return new TwilioProvider();
    }

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        setContentView(R.layout.activity_main);
        prefs = getSharedPreferences("voicecall", MODE_PRIVATE);
        audioManager = (AudioManager) getSystemService(Context.AUDIO_SERVICE);

        serverUrl = findViewById(R.id.server_url);
        apiKey = findViewById(R.id.api_key);
        number = findViewById(R.id.number);
        callButton = findViewById(R.id.call_button);
        status = findViewById(R.id.status);
        Spinner preset = findViewById(R.id.preset);

        serverUrl.setText(prefs.getString("server", ""));
        apiKey.setText(prefs.getString("key", ""));

        LinearLayout slidersBox = findViewById(R.id.sliders);
        SeekBar.OnSeekBarChangeListener sliderListener = new SeekBar.OnSeekBarChangeListener() {
            @Override public void onProgressChanged(SeekBar bar, int progress, boolean fromUser) {
                applyVoice();
                if (fromUser && !updatingFromPreset) {
                    preset.setSelection(CUSTOM); // the user is fine-tuning by hand
                }
            }
            @Override public void onStartTrackingTouch(SeekBar bar) { }
            @Override public void onStopTrackingTouch(SeekBar bar) { }
        };
        for (int i = 0; i < SLIDER_NAMES.length; i++) {
            TextView label = new TextView(this);
            label.setPadding(0, i == 0 ? 8 : 20, 0, 0);
            SeekBar bar = new SeekBar(this);
            bar.setMax(SLIDER_MAX[i]);
            slidersBox.addView(label);
            slidersBox.addView(bar);
            labels[i] = label;
            bars[i] = bar;
        }

        preset.setAdapter(new ArrayAdapter<>(this, android.R.layout.simple_spinner_dropdown_item, PRESET_NAMES));
        int savedPreset = prefs.getInt("preset", 0);
        preset.setSelection(savedPreset);
        // restore the exact slider positions the user last used
        float[] saved = new float[SLIDER_NAMES.length];
        for (int i = 0; i < saved.length; i++) {
            saved[i] = prefs.getFloat("s" + i, PRESETS[savedPreset][i]);
        }
        updatingFromPreset = true;
        setSliders(saved);
        updatingFromPreset = false;
        preset.setOnItemSelectedListener(new AdapterView.OnItemSelectedListener() {
            @Override public void onItemSelected(AdapterView<?> p, View v, int pos, long id) {
                prefs.edit().putInt("preset", pos).apply();
                if (pos != CUSTOM) {
                    updatingFromPreset = true;
                    setSliders(PRESETS[pos]);
                    updatingFromPreset = false;
                }
            }
            @Override public void onNothingSelected(AdapterView<?> p) { }
        });
        for (SeekBar bar : bars) bar.setOnSeekBarChangeListener(sliderListener);
        applyVoice();

        callButton.setOnClickListener(v -> {
            if (provider.isActive()) provider.hangUp();
            else startCall();
        });

        final Button testButton = findViewById(R.id.test_button);
        testButton.setOnClickListener(v -> {
            if (provider.isActive()) {
                status.setText("Hang up the call before testing");
                return;
            }
            if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
                requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO,
                        Manifest.permission.POST_NOTIFICATIONS}, 1);
                status.setText("Allow microphone access, then tap Test again");
                return;
            }
            testButton.setEnabled(false);
            callButton.setEnabled(false);
            VoiceTester.run(voiceValues(),
                    new VoiceTester.Callback() {
                        @Override public void onStatus(String s) {
                            runOnUiThread(() -> status.setText(s));
                        }
                        @Override public void onDone(String error) {
                            runOnUiThread(() -> {
                                status.setText(error == null ? "Test finished. Try another voice setting." : error);
                                testButton.setEnabled(true);
                                callButton.setEnabled(true);
                            });
                        }
                    });
        });
    }

    private float value(int i) { return SLIDER_MIN[i] + bars[i].getProgress() * SLIDER_STEP[i]; }

    private float[] voiceValues() {
        float[] v = new float[SLIDER_NAMES.length];
        for (int i = 0; i < v.length; i++) v[i] = value(i);
        return v;
    }

    private void setSliders(float[] v) {
        for (int i = 0; i < bars.length; i++) {
            bars[i].setProgress(Math.round((v[i] - SLIDER_MIN[i]) / SLIDER_STEP[i]));
        }
    }

    /** Pushes the slider values into the live audio engine (works mid-call) and saves them. */
    private void applyVoice() {
        float[] v = voiceValues();
        audio.setVoice(v[0], v[1]);
        audio.setStyle(v[2], v[3], v[4]);
        java.util.Locale us = java.util.Locale.US;
        labels[0].setText(String.format(us, "Target pitch: %.0f Hz", v[0]));
        labels[1].setText(String.format(us, "Voice body (formants): x%.2f", v[1]));
        labels[2].setText(String.format(us, "Pitch variation: x%.2f", v[2]));
        labels[3].setText(String.format(us, "Breathiness: %.0f%%", v[3] * 100f));
        labels[4].setText(String.format(us, "Brightness: %+.2f", v[4]));
        SharedPreferences.Editor e = prefs.edit();
        for (int i = 0; i < v.length; i++) e.putFloat("s" + i, v[i]);
        e.apply();
    }

    private void startCall() {
        String to = number.getText().toString().trim().replace(" ", "");
        if (!to.matches("\\+\\d{8,15}")) {
            status.setText("Enter the number with country code, e.g. +919876543210");
            return;
        }
        if (serverUrl.getText().toString().trim().isEmpty() || apiKey.getText().toString().trim().isEmpty()) {
            status.setText("Enter the server URL and your access key");
            return;
        }
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO,
                    Manifest.permission.POST_NOTIFICATIONS}, 1);
            status.setText("Allow microphone access, then tap Call again");
            return;
        }
        prefs.edit()
                .putString("server", serverUrl.getText().toString().trim())
                .putString("key", apiKey.getText().toString().trim())
                .apply();

        callButton.setEnabled(false);
        status.setText("Connecting...");
        final String server = serverUrl.getText().toString().trim();
        final String key = apiKey.getText().toString().trim();

        new Thread(() -> {
            try {
                final String token = fetchToken(server, key);
                runOnUiThread(() -> beginCall(token, to));
            } catch (Exception e) {
                runOnUiThread(() -> {
                    status.setText("Could not reach server: " + e.getMessage());
                    callButton.setEnabled(true);
                });
            }
        }).start();
    }

    private void beginCall(String token, String to) {
        previousAudioMode = audioManager.getMode();
        audioManager.setMode(AudioManager.MODE_IN_COMMUNICATION);
        CallService.start(this);

        provider.call(this, token, to, audio, new CallProvider.Listener() {
            @Override public void onStatus(String s) {
                runOnUiThread(() -> {
                    status.setText(s);
                    callButton.setText("Hang up");
                    callButton.setEnabled(true);
                });
            }
            @Override public void onEnded(String reason) {
                runOnUiThread(() -> {
                    audioManager.setMode(previousAudioMode);
                    CallService.stop(MainActivity.this);
                    status.setText(reason == null ? "Call ended" : reason);
                    callButton.setText("Call");
                    callButton.setEnabled(true);
                });
            }
        });
    }

    private static String fetchToken(String server, String key) throws Exception {
        String base = server.endsWith("/") ? server.substring(0, server.length() - 1) : server;
        HttpURLConnection c = (HttpURLConnection) new URL(base + "/token").openConnection();
        c.setRequestProperty("x-api-key", key);
        c.setConnectTimeout(8000);
        c.setReadTimeout(8000);
        int code = c.getResponseCode();
        if (code == 401) throw new Exception("wrong access key");
        if (code != 200) throw new Exception("server returned " + code);
        try (BufferedReader r = new BufferedReader(new InputStreamReader(c.getInputStream()))) {
            return r.readLine().trim();
        }
    }
}
