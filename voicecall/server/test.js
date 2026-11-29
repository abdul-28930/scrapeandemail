const assert = require("assert");
const http = require("http");
const { loadConfig, isDialable, createApp } = require("./server");

const cfg = loadConfig({
  TWILIO_ACCOUNT_SID: "AC" + "0".repeat(32),
  TWILIO_AUTH_TOKEN: "tok",
  TWILIO_API_KEY_SID: "SK" + "0".repeat(32),
  TWILIO_API_KEY_SECRET: "secret",
  TWILIO_TWIML_APP_SID: "AP" + "0".repeat(32),
  CALLER_ID: "+911234567890",
  PUBLIC_URL: "https://example.com",
  EMPLOYEE_KEYS: "priya:k1,anita:k2",
  ALLOWED_PREFIXES: "+91",
});

assert(isDialable("+919876543210", cfg.allowedPrefixes));
assert(!isDialable("+14155550123", cfg.allowedPrefixes));
assert(!isDialable("9876543210", cfg.allowedPrefixes));
assert(!isDialable("+91; DROP", cfg.allowedPrefixes));

function request(port, method, path, { headers = {}, body } = {}) {
  return new Promise((resolve, reject) => {
    const r = http.request({ port, method, path, headers }, (res) => {
      let d = ""; res.on("data", (c) => (d += c)); res.on("end", () => resolve({ status: res.statusCode, body: d }));
    });
    r.on("error", reject);
    if (body) r.write(body);
    r.end();
  });
}

(async () => {
  const server = createApp(cfg, { validateSignature: false }).listen(0);
  const port = server.address().port;
  try {
    assert.strictEqual((await request(port, "GET", "/token")).status, 401);
    assert.strictEqual((await request(port, "GET", "/token", { headers: { "x-api-key": "nope" } })).status, 401);
    const t = await request(port, "GET", "/token", { headers: { "x-api-key": "k1" } });
    assert.strictEqual(t.status, 200);
    const payload = JSON.parse(Buffer.from(t.body.split(".")[1], "base64").toString());
    assert.strictEqual(payload.grants.identity, "priya");
    assert.strictEqual(payload.grants.voice.outgoing.application_sid, "AP" + "0".repeat(32));

    const form = (to) => ({ headers: { "content-type": "application/x-www-form-urlencoded" }, body: `To=${encodeURIComponent(to)}&Caller=client:priya` });
    const ok = await request(port, "POST", "/voice", form("+919876543210"));
    assert(ok.body.includes('callerId="+911234567890"') && ok.body.includes("+919876543210"), ok.body);
    const bad = await request(port, "POST", "/voice", form("+14155550123"));
    assert(bad.body.includes("<Hangup") && !bad.body.includes("<Dial"), bad.body);

    // signature check is on by default: unsigned request must be rejected
    const strict = createApp(cfg).listen(0);
    const r = await request(strict.address().port, "POST", "/voice", form("+919876543210"));
    assert.strictEqual(r.status, 403);
    strict.close();
    console.log("all server tests passed");
  } finally { server.close(); }
})().catch((e) => { console.error(e); process.exit(1); });
