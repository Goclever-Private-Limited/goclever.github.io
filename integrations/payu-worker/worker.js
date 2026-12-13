/**
 * GoClever — PayU hosted-checkout hash service (Cloudflare Workers / any Fetch-API runtime).
 *
 * Why this exists: the website is static (GitHub Pages). PayU requires a SHA-512 hash
 * signed with the merchant SALT, and posts the payment result back to surl/furl with
 * an HTTP POST — neither can be done safely or at all from a static site.
 *
 * Routes
 *   POST /payu/initiate   JSON booking  -> { action, fields } for an auto-submitted form to PayU
 *   POST /payu/callback   PayU's form POST (surl/furl) -> verifies reverse hash -> 303 to the site
 *
 * Environment (set as secrets — never commit real values):
 *   PAYU_KEY, PAYU_SALT         merchant key and salt (test or live)
 *   PAYU_MODE                   "test" | "live"
 *   SITE_URL                    e.g. https://goclever.in
 *   WORKER_URL                  public URL of this worker, e.g. https://pay.goclever.in
 *   BOOKING_WEBHOOK_URL         optional: receives booking + payment events as JSON (CRM, Slack, email relay)
 */

// Amounts are decided HERE, never by the browser. Keep in sync with src/data/booking.ts.
const PLANS = {
  "ai-integration": { amount: "4999.00", product: "GoClever AI Integration Strategy Session" },
  "consumer-experience": { amount: "2999.00", product: "GoClever Consumer App Experience Review" },
  "product-consulting": { amount: "2999.00", product: "GoClever Product Quality Consultation" },
};

const SLOTS = new Set(["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"]);
const PAYU_URL = { test: "https://test.payu.in/_payment", live: "https://secure.payu.in/_payment" };

const sha512 = async (text) => {
  const digest = await crypto.subtle.digest("SHA-512", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

const safeEqual = (a, b) => {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};

const json = (body, status, headers) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...headers } });

const cors = (env) => ({
  "Access-Control-Allow-Origin": env.SITE_URL,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  Vary: "Origin",
});

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** Validate and normalise the booking sent by the website. Returns [booking, error]. */
const parseBooking = (raw) => {
  const plan = PLANS[raw?.plan];
  if (!plan) return [null, "Unknown plan"];
  const b = {
    plan: raw.plan,
    ref: str(raw.ref, 20),
    name: str(raw.name, 60),
    email: str(raw.email, 100).toLowerCase(),
    phone: str(raw.phone, 16).replace(/[\s()-]/g, ""),
    company: str(raw.company, 100),
    role: str(raw.role, 80),
    topic: str(raw.topic, 100),
    productUrl: str(raw.productUrl, 200),
    problem: str(raw.problem, 2000),
    outcome: str(raw.outcome, 300),
    date: str(raw.date, 10),
    time: str(raw.time, 5),
    mode: str(raw.mode, 40),
    altSlot: str(raw.altSlot, 100),
  };
  if (!/^GC[A-Z]{2}\d{6}[A-Z0-9]{4}$/.test(b.ref)) return [null, "Invalid reference"];
  if (!/^[\p{L} .'-]{2,60}$/u.test(b.name)) return [null, "Invalid name"];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email)) return [null, "Invalid email"];
  if (!/^\+?\d{10,13}$/.test(b.phone)) return [null, "Invalid phone"];
  if (b.problem.length < 30) return [null, "Problem description too short"];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date) || !SLOTS.has(b.time)) return [null, "Invalid slot"];
  return [b, null];
};

const notify = async (env, event, payload) => {
  if (!env.BOOKING_WEBHOOK_URL) return;
  try {
    await fetch(env.BOOKING_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event, at: new Date().toISOString(), ...payload }),
    });
  } catch {
    // Notification failure must never block a payment.
  }
};

async function initiate(request, env) {
  let raw;
  try {
    raw = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400, cors(env));
  }
  const [b, error] = parseBooking(raw);
  if (error) return json({ error }, 422, cors(env));

  const plan = PLANS[b.plan];
  const rand = crypto.getRandomValues(new Uint8Array(3));
  const txnid = `${b.ref}${[...rand].map((x) => x.toString(16).padStart(2, "0")).join("")}`.toUpperCase();
  // PayU accepts letters and spaces in firstname; strip anything else.
  const firstname = b.name.replace(/[^\p{L} ]/gu, "").slice(0, 60) || "Customer";
  const udf = [b.ref, b.plan, b.date, b.time, ""];

  // sha512(key|txnid|amount|productinfo|firstname|email|udf1|udf2|udf3|udf4|udf5||||||SALT)
  const hash = await sha512(
    [env.PAYU_KEY, txnid, plan.amount, plan.product, firstname, b.email, ...udf, "", "", "", "", "", env.PAYU_SALT].join("|"),
  );

  await notify(env, "booking.created", { txnid, booking: b, amount: plan.amount });

  return json(
    {
      action: PAYU_URL[env.PAYU_MODE === "live" ? "live" : "test"],
      fields: {
        key: env.PAYU_KEY,
        txnid,
        amount: plan.amount,
        productinfo: plan.product,
        firstname,
        email: b.email,
        phone: b.phone.replace(/^\+/, ""),
        surl: `${env.WORKER_URL}/payu/callback`,
        furl: `${env.WORKER_URL}/payu/callback`,
        udf1: udf[0],
        udf2: udf[1],
        udf3: udf[2],
        udf4: udf[3],
        udf5: udf[4],
        hash,
      },
    },
    200,
    cors(env),
  );
}

async function callback(request, env) {
  const form = await request.formData();
  const f = (k) => String(form.get(k) ?? "");
  const status = f("status");
  // Reverse hash: [additionalCharges|]SALT|status||||||udf5|udf4|udf3|udf2|udf1|email|firstname|productinfo|amount|txnid|key
  const parts = [env.PAYU_SALT, status, "", "", "", "", "", f("udf5"), f("udf4"), f("udf3"), f("udf2"), f("udf1"), f("email"), f("firstname"), f("productinfo"), f("amount"), f("txnid"), env.PAYU_KEY];
  if (f("additionalCharges")) parts.unshift(f("additionalCharges"));
  const expected = await sha512(parts.join("|"));
  const valid = safeEqual(expected, f("hash").toLowerCase());

  const plan = PLANS[f("udf2")];
  const amountOk = plan && plan.amount === Number(f("amount")).toFixed(2);
  const ref = encodeURIComponent(f("udf1").replace(/[^A-Z0-9]/gi, ""));

  if (valid && amountOk && status === "success") {
    await notify(env, "payment.success", { ref: f("udf1"), txnid: f("txnid"), mihpayid: f("mihpayid"), amount: f("amount") });
    return Response.redirect(`${env.SITE_URL}/book/payment-success?ref=${ref}`, 303);
  }
  const reason = !valid ? "Payment response could not be verified." : f("error_Message") || "The payment was cancelled or declined.";
  await notify(env, "payment.failed", { ref: f("udf1"), txnid: f("txnid"), status, verified: valid });
  return Response.redirect(`${env.SITE_URL}/book/payment-failed?ref=${ref}&reason=${encodeURIComponent(reason.slice(0, 120))}`, 303);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(env) });
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
    try {
      if (url.pathname === "/payu/initiate") return await initiate(request, env);
      if (url.pathname === "/payu/callback") return await callback(request, env);
      return new Response("Not found", { status: 404 });
    } catch {
      return json({ error: "Internal error" }, 500, cors(env));
    }
  },
};
