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
import android.widget.Spinner;
import android.widget.TextView;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;

public class MainActivity extends Activity {
    /** Voice is ALWAYS shifted; there is deliberately no "off" choice. */
    private static final String[] PRESET_NAMES = {
            "Deeper (-4)", "Much deeper (-6)", "Slightly deeper (-2)",
            "Higher (+4)", "Much higher (+6)"};
    private static final float[] PRESET_SEMITONES = {-4f, -6f, -2f, 4f, 6f};

    private final VoiceChangerAudioDevice audio = new VoiceChangerAudioDevice();
    private final CallProvider provider = createProvider();

    private EditText serverUrl, apiKey, number;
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

        preset.setAdapter(new ArrayAdapter<>(this, android.R.layout.simple_spinner_dropdown_item, PRESET_NAMES));
        preset.setSelection(prefs.getInt("preset", 0));
        applyPreset(prefs.getInt("preset", 0));
        preset.setOnItemSelectedListener(new AdapterView.OnItemSelectedListener() {
            @Override public void onItemSelected(AdapterView<?> p, View v, int pos, long id) {
                prefs.edit().putInt("preset", pos).apply();
                applyPreset(pos);
            }
            @Override public void onNothingSelected(AdapterView<?> p) { }
        });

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
            VoiceTester.run(PRESET_SEMITONES[((Spinner) findViewById(R.id.preset)).getSelectedItemPosition()],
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

    private void applyPreset(int pos) {
        audio.setSemitones(PRESET_SEMITONES[pos]); // takes effect immediately, even mid-call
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
