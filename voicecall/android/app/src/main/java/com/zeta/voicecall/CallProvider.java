package com.zeta.voicecall;

import android.content.Context;

/**
 * Telephony backend. Twilio is the only implementation today; to move to an Indian
 * provider (Exotel, Knowlarity, ...) implement this interface and return it from
 * {@link MainActivity#createProvider()}. The voice changer does not depend on it.
 */
public interface CallProvider {

    interface Listener {
        void onStatus(String status);
        void onEnded(String reason); // reason == null for a normal hang-up
    }

    /** Starts an outbound call to an E.164 number. {@code accessToken} comes from our server. */
    void call(Context context, String accessToken, String toNumber,
              VoiceChangerAudioDevice audio, Listener listener);

    void hangUp();

    boolean isActive();
}
