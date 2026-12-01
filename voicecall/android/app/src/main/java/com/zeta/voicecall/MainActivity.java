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
import android.widget.SeekBar;
import android.widget.Spinner;
import android.widget.TextView;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;

public class MainActivity extends Activity {
    /** Voice is ALWAYS shifted; there is deliberately no "off" choice. */
    private static final String[] PRESET_NAMES = {
            "Female \u2192 Male (natural)", "Female \u2192 Male (deeper)",
            "Male \u2192 Female (natural)", "Male \u2192 Female (higher)", "Custom"};
    // Target pitch in Hz (the app learns the speaker's own pitch and maps it onto this),
    // and formant ratio (<1 = bigger body / deeper, >1 = smaller / brighter).
    // Values follow voice-gender-conversion literature: male ~125 Hz / x0.85, female ~210 Hz / x1.18.
    private static final float[] PRESET_PITCH = {125f, 110f, 210f, 230f, 150f};
    private static final float[] PRESET_FORMANT = {0.85f, 0.80f, 1.18f, 1.22f, 1.0f};
    private static final int CUSTOM = 4;

    private final VoiceChangerAudioDevice audio = new VoiceChangerAudioDevice();
    private final CallProvider provider = createProvider();

    private EditText serverUrl, apiKey, number;
    private SeekBar pitchBar, formantBar;
    private TextView pitchLabel, formantLabel;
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

        pitchBar = findViewById(R.id.pitch_bar);
        formantBar = findViewById(R.id.formant_bar);
        pitchLabel = findViewById(R.id.pitch_label);
        formantLabel = findViewById(R.id.formant_label);

        preset.setAdapter(new ArrayAdapter<>(this, android.R.layout.simple_spinner_dropdown_item, PRESET_NAMES));
        int savedPreset = prefs.getInt("preset", 0);
        preset.setSelection(savedPreset);
        // restore the exact slider positions the user last used
        setSliders(prefs.getFloat("targetHz", PRESET_PITCH[savedPreset]),
                prefs.getFloat("formant", PRESET_FORMANT[savedPreset]));
        preset.setOnItemSelectedListener(new AdapterView.OnItemSelectedListener() {
            @Override public void onItemSelected(AdapterView<?> p, View v, int pos, long id) {
                prefs.edit().putInt("preset", pos).apply();
                if (pos != CUSTOM) {
                    updatingFromPreset = true;
                    setSliders(PRESET_PITCH[pos], PRESET_FORMANT[pos]);
                    updatingFromPreset = false;
                }
            }
            @Override public void onNothingSelected(AdapterView<?> p) { }
        });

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
        pitchBar.setOnSeekBarChangeListener(sliderListener);
        formantBar.setOnSeekBarChangeListener(sliderListener);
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
            VoiceTester.run(targetHz(), formantRatio(),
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

    private float targetHz() { return 80f + pitchBar.getProgress(); }

    private float formantRatio() { return 0.75f + formantBar.getProgress() / 100f; }

    private void setSliders(float targetHz, float formant) {
        pitchBar.setProgress(Math.round(targetHz - 80f));
        formantBar.setProgress(Math.round((formant - 0.75f) * 100f));
    }

    /** Pushes the slider values into the live audio engine (works mid-call) and saves them. */
    private void applyVoice() {
        float hz = targetHz();
        float fm = formantRatio();
        audio.setVoice(hz, fm);
        pitchLabel.setText(String.format(java.util.Locale.US, "Target pitch: %.0f Hz", hz));
        formantLabel.setText(String.format(java.util.Locale.US, "Voice body (formants): x%.2f", fm));
        prefs.edit().putFloat("targetHz", hz).putFloat("formant", fm).apply();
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
