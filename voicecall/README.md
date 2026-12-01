# Zeta Call

Android calling app for the sales team. Reps dial customers from the app; the customer
sees only the **company number** (never the rep's personal number) and hears a
**pitch-shifted voice** (always on, no off switch).

```
Android app --(internet, Twilio Voice SDK)--> Twilio --(phone network)--> customer
   mic -> PitchShifter                          ^
   token <- server/ (GET /token, POST /voice) --+   dials with CALLER_ID
```

- `android/` - the app (Java, minSdk 26). `PitchShifter` does the voice change,
  `VoiceChangerAudioDevice` plugs it into Twilio's microphone path,
  `CallProvider` is the swappable telephony backend (`TwilioProvider` today).
- `server/` - tiny Node server: issues per-employee tokens and returns the TwiML that dials out.

## 1. Twilio setup
1. Create a Twilio account; buy or verify the number customers should see (`CALLER_ID`).
2. Console > Account > API keys: create a key (gives `SK...` + secret).
3. Console > Voice > TwiML Apps: create an app, Voice request URL = `https://YOUR_SERVER/voice` (POST).
   Note its `AP...` SID.
4. Voice > Geo permissions: enable India.

## 2. Run the server
```bash
cd voicecall/server
cp .env.example .env     # fill in; one access key per employee
npm install
set -a; . ./.env; set +a; npm start
```
It must be reachable over **https** (Render, Railway, a VPS behind Caddy, ...). Set `PUBLIC_URL`
to that address. Calls are logged to stdout (employee -> number). `ALLOWED_PREFIXES=+91`
restricts dialing to India.

## 3. Build the APK
Push to GitHub: the **Zeta Call APK** workflow builds it and attaches `zeta-call-debug-apk`
to the run (Actions tab). Or locally with the Android SDK: `cd voicecall/android && ./gradlew assembleDebug`
(output: `app/build/outputs/apk/debug/app-debug.apk`).

Install on each phone (allow "install unknown apps"), open it, enter the server URL and
that employee's access key once, allow the microphone, and call.

## Voice settings
The voice changer (`VoiceMorph`) works like Praat's "Change gender": it learns the speaker's own
median pitch while they talk and maps it onto a **target pitch**, and it moves the **formants**
(the "body" of the voice) separately. So a deep-voiced and a high-voiced woman both end up at the
same male pitch. Changes apply immediately, even mid-call, and are remembered.

| Goal | Target pitch | Voice body (formants) |
|---|---|---|
| Female -> Male (natural) | 125 Hz | x0.85 |
| Female -> Male (deeper) | 110 Hz | x0.80 |
| Male -> Female (natural) | 210 Hz | x1.18 |
| Male -> Female (higher) | 230 Hz | x1.22 |

These values come from voice-gender-conversion research (Praat's Change gender and Childers' scaling
factors: formants about x1.1-1.2 for male->female and x0.83-0.9 for female->male). The pitch change
is limited to a factor of two, where PSOLA stays clean.

Use **Test my voice** to record 5 seconds and hear the original and the changed voice before calling.
If it sounds like a "cartoon", move the target pitch closer to your own voice and keep the formant
change; if it sounds muffled, bring the formant slider back toward x1.00.

## Known limits
- Customers' own calls to the rep are not handled (outbound only).
- This is a signal-processing voice changer, not AI voice conversion: it sounds natural at moderate
  settings (up to about 7-8 semitones) but is recognisably processed at large ones. Latency is about 64 ms.
- Indian numbers via Twilio use an international caller ID that Indian carriers may flag; see the
  pricing/compliance discussion. To move to an Indian provider, implement `CallProvider`.
