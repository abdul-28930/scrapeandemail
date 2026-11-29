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
Presets are in `MainActivity` (`PRESET_SEMITONES`). -4 makes a female voice sound clearly male;
+4 does the reverse. Stay within about +/-6; beyond that artifacts become obvious.

## Known limits
- Customers' own calls to the rep are not handled (outbound only).
- Pitch shifting is a signal-processing effect, not AI voice conversion: it sounds natural at
  moderate settings but is recognisably processed at large ones. Test with real calls.
- Indian numbers via Twilio use an international caller ID that Indian carriers may flag; see the
  pricing/compliance discussion. To move to an Indian provider, implement `CallProvider`.
