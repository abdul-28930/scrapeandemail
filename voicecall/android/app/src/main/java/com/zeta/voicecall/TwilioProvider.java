package com.zeta.voicecall;

import android.content.Context;

import com.twilio.voice.Call;
import com.twilio.voice.CallException;
import com.twilio.voice.ConnectOptions;
import com.twilio.voice.Voice;

import java.util.HashMap;
import java.util.Map;

/** Twilio Programmable Voice (Voice Android SDK) backend. */
public class TwilioProvider implements CallProvider {
    private Call activeCall;

    @Override
    public void call(Context context, String accessToken, String toNumber,
                     VoiceChangerAudioDevice audio, final Listener listener) {
        // Must be set before the call starts; it makes Twilio use our shifted microphone.
        Voice.setAudioDevice(audio);

        Map<String, String> params = new HashMap<>();
        params.put("To", toNumber);
        ConnectOptions options = new ConnectOptions.Builder(accessToken).params(params).build();

        activeCall = Voice.connect(context, options, new Call.Listener() {
            @Override public void onRinging(Call call) { listener.onStatus("Ringing..."); }

            @Override public void onConnected(Call call) { listener.onStatus("Connected"); }

            @Override public void onConnectFailure(Call call, CallException e) {
                activeCall = null;
                listener.onEnded("Could not connect: " + e.getMessage() + " (" + e.getErrorCode() + ")");
            }

            @Override public void onReconnecting(Call call, CallException e) {
                listener.onStatus("Network problem, reconnecting...");
            }

            @Override public void onReconnected(Call call) { listener.onStatus("Connected"); }

            @Override public void onDisconnected(Call call, CallException e) {
                activeCall = null;
                listener.onEnded(e == null ? null : "Call ended: " + e.getMessage());
            }
        });
    }

    @Override
    public void hangUp() {
        if (activeCall != null) activeCall.disconnect();
    }

    @Override
    public boolean isActive() {
        return activeCall != null;
    }
}
