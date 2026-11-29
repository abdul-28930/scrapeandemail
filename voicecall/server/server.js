// Small server for the Zeta Call app:
//   GET  /token  -> short-lived Twilio access token for an employee (needs x-api-key)
//   POST /voice  -> Twilio webhook; dials the customer using the COMPANY caller ID
// Customers only ever see CALLER_ID, never an employee's personal number.
const express = require("express");
const twilio = require("twilio");

function loadConfig(env = process.env) {
  const employees = {};
  for (const pair of (env.EMPLOYEE_KEYS || "").split(",").map((s) => s.trim()).filter(Boolean)) {
    const i = pair.indexOf(":");
    if (i > 0) employees[pair.slice(i + 1)] = pair.slice(0, i); // key -> name
  }
  return {
    accountSid: env.TWILIO_ACCOUNT_SID,
    authToken: env.TWILIO_AUTH_TOKEN,
    apiKeySid: env.TWILIO_API_KEY_SID,
    apiKeySecret: env.TWILIO_API_KEY_SECRET,
    twimlAppSid: env.TWILIO_TWIML_APP_SID,
    callerId: env.CALLER_ID,
    publicUrl: (env.PUBLIC_URL || "").replace(/\/$/, ""),
    allowedPrefixes: (env.ALLOWED_PREFIXES || "").split(",").map((s) => s.trim()).filter(Boolean),
    employees,
  };
}

function isDialable(to, allowedPrefixes) {
  if (!/^\+\d{8,15}$/.test(to || "")) return false;
  return allowedPrefixes.length === 0 || allowedPrefixes.some((p) => to.startsWith(p));
}

function createApp(cfg, { validateSignature = true } = {}) {
  const app = express();
  app.use(express.urlencoded({ extended: false }));

  app.get("/health", (_req, res) => res.send("ok"));

  app.get("/token", (req, res) => {
    const identity = cfg.employees[req.get("x-api-key")];
    if (!identity) return res.status(401).send("unauthorized");
    const { AccessToken } = twilio.jwt;
    const token = new AccessToken(cfg.accountSid, cfg.apiKeySid, cfg.apiKeySecret, {
      identity,
      ttl: 3600,
    });
    token.addGrant(
      new AccessToken.VoiceGrant({ outgoingApplicationSid: cfg.twimlAppSid, incomingAllow: false })
    );
    res.type("text/plain").send(token.toJwt());
  });

  app.post("/voice", (req, res) => {
    if (validateSignature) {
      const ok = twilio.validateRequest(
        cfg.authToken,
        req.get("x-twilio-signature") || "",
        cfg.publicUrl + "/voice",
        req.body
      );
      if (!ok) return res.status(403).send("bad signature");
    }
    const response = new twilio.twiml.VoiceResponse();
    const to = req.body.To;
    const caller = req.body.Caller || "unknown"; // "client:<employee>"
    if (!isDialable(to, cfg.allowedPrefixes)) {
      console.log(`[blocked] ${caller} -> ${to}`);
      response.say("This number cannot be dialed.");
      response.hangup();
    } else {
      console.log(`[call] ${new Date().toISOString()} ${caller} -> ${to}`);
      response.dial({ callerId: cfg.callerId, answerOnBridge: true }, to);
    }
    res.type("text/xml").send(response.toString());
  });

  return app;
}

module.exports = { loadConfig, isDialable, createApp };

if (require.main === module) {
  const cfg = loadConfig();
  const missing = ["accountSid", "authToken", "apiKeySid", "apiKeySecret", "twimlAppSid", "callerId", "publicUrl"]
    .filter((k) => !cfg[k]);
  if (missing.length || Object.keys(cfg.employees).length === 0) {
    console.error("Missing config: " + [...missing, Object.keys(cfg.employees).length ? "" : "EMPLOYEE_KEYS"].filter(Boolean).join(", "));
    process.exit(1);
  }
  const port = process.env.PORT || 3000;
  createApp(cfg).listen(port, () => console.log("Zeta Call server on :" + port));
}
