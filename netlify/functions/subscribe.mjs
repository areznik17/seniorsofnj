// Seniors of NJ newsletter signup: adds the reader to Resend (tagged by site and page)
// and sends a short welcome email once seniorsofnj.com is verified in Resend.
const SITE = "Seniors of NJ";
const FROM = "Seniors of NJ <hello@seniorsofnj.com>";
const ok = (body = { ok: true }, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "x-robots-tag": "noindex" } });

const welcomeHtml = () => `<!doctype html><html><body style="margin:0;background:#FBF8F3;font-family:Georgia,serif;color:#1F2A26">
<div style="max-width:560px;margin:0 auto;padding:32px 24px">
<p style="font-size:20px;margin:0 0 16px"><b>Welcome to Seniors of NJ</b></p>
<p style="font-size:17px;line-height:1.6">Thanks for joining. We'll send you updates for older adults in New Jersey when something changes that you should know about, like new income limits, deadlines and programs.</p>
<p style="font-size:17px;line-height:1.6">A few guides readers use most:</p>
<ul style="font-size:17px;line-height:1.8;padding-left:20px">
<li><a href="https://seniorsofnj.com/article/property-tax-relief-nj/" style="color:#1F3B33">ANCHOR, Senior Freeze and Stay NJ</a></li>
<li><a href="https://seniorsofnj.com/article/prescription-and-bill-help/" style="color:#1F3B33">PAAD and Senior Gold prescription help</a></li>
<li><a href="https://seniorsofnj.com/article/medicare-costs-2027-nj/" style="color:#1F3B33">What Medicare costs in 2027</a></li>
<li><a href="https://seniorsofnj.com/find-help/" style="color:#1F3B33">Find care help near you</a></li>
<li><a href="https://seniorsofnj.com/counties/" style="color:#1F3B33">Help in your county</a></li>
</ul>
<p style="font-size:14px;line-height:1.6;color:#55605B;margin-top:28px">You're getting this because this email was entered at seniorsofnj.com. If that wasn't you, you can ignore this message. Seniors of NJ is an independent guide, not a government agency.</p>
</div></body></html>`;

export default async (req) => {
  if (req.method !== "POST") return ok({ ok: false }, 405);
  let email = "", page = "", bot = "", town = "";
  try {
    const ct = req.headers.get("content-type") || "";
    if (ct.includes("application/json")) {
      const j = await req.json();
      email = j.email || ""; page = j.page || ""; bot = j["bot-field"] || ""; town = j.town || "";
    } else {
      const f = new URLSearchParams(await req.text());
      email = f.get("email") || ""; page = f.get("page") || ""; bot = f.get("bot-field") || ""; town = f.get("town") || "";
    }
  } catch { return ok({ ok: false }, 400); }
  email = String(email).trim().toLowerCase().slice(0, 200);
  page = String(page).slice(0, 200);
  town = String(town).replace(/[<>]/g, "").trim().slice(0, 60); // optional, typed by the reader
  if (bot) return ok(); // honeypot
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return ok({ ok: false, error: "email" }, 400);

  // Content sites use their own Resend account, never the Home Happenings one.
  const key = process.env.CONTENT_RESEND_API_KEY;
  if (!key) return ok({ ok: true, resend: "off" }); // Netlify Forms still keeps the signup
  const H = { Authorization: `Bearer ${key}`, "Content-Type": "application/json" };

  const base = { source_site: SITE, signup_page: page, network: "content_sites" };
  const add = (properties) => fetch("https://api.resend.com/contacts", {
    method: "POST", headers: H,
    body: JSON.stringify({ email, unsubscribed: false, properties }),
  }).catch(() => null);
  let c = await add(town ? { ...base, town } : base);
  // If the account has no "town" property yet, keep the signup without it.
  if (town && c && !c.ok && c.status !== 409) c = await add(base);
  const isNew = !!c && c.ok;

  if (isNew) {
    await fetch("https://api.resend.com/emails", {
      method: "POST", headers: H,
      body: JSON.stringify({ from: FROM, to: [email], subject: "Welcome to Seniors of NJ", html: welcomeHtml() }),
    }).catch(() => null);
  }
  return ok();
};
