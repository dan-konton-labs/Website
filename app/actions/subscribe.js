"use server";

import { headers } from "next/headers";

const BUTTONDOWN_URL = "https://api.buttondown.com/v1/subscribers";
const TURNSTILE_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

// Kept deliberately simple: Buttondown does the real validation.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Buttondown codes that mean "this address is already on the list".
// We show the same message as a new signup so the form never reveals
// whether someone is subscribed.
const ALREADY_SUBSCRIBED = new Set([
  "email_already_exists",
  "subscriber_already_exists",
]);

const CHECK_INBOX = {
  status: "success",
  message: "Nearly there. Check your inbox for a link to confirm.",
};

function clientIp(h) {
  const forwarded = h.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return h.get("x-real-ip") || undefined;
}

async function passesTurnstile(token, ip) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  // Turnstile is switched on by setting both keys. Until then the
  // honeypot and Buttondown's own spam checks are the only filters.
  if (!secret) return true;
  if (!token) return false;

  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);

  try {
    const res = await fetch(TURNSTILE_URL, { method: "POST", body });
    const data = await res.json();
    return data.success === true;
  } catch (err) {
    console.error("Turnstile verification failed:", err);
    return false;
  }
}

async function addSubscriber(formData) {
  const email = String(formData.get("email") || "").trim();

  // Honeypot: people never see this field, bots tend to fill it in.
  // Pretend it worked so the bot learns nothing.
  if (formData.get("company")) return CHECK_INBOX;

  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return { status: "error", message: "That email address doesn't look right." };
  }

  // Forgive common paste slips: surrounding spaces or newlines, and the
  // "Token " prefix copied along with the key.
  const apiKey = (process.env.BUTTONDOWN_API_KEY || "")
    .trim()
    .replace(/^Token\s+/i, "");
  if (!apiKey) {
    console.error("BUTTONDOWN_API_KEY is not set; cannot add subscribers.");
    return {
      status: "error",
      message: "Signups aren't open just yet. Please try again soon.",
    };
  }

  const h = await headers();
  const ip = clientIp(h);

  if (!(await passesTurnstile(formData.get("cf-turnstile-response"), ip))) {
    return {
      status: "error",
      message: "We couldn't confirm you're human. Please reload and try again.",
    };
  }

  const payload = {
    email_address: email,
    tags: ["website"],
    referrer_url: h.get("referer") || undefined,
    ip_address: ip,
  };

  let res;
  try {
    res = await fetch(BUTTONDOWN_URL, {
      method: "POST",
      headers: {
        Authorization: `Token ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
  } catch (err) {
    console.error("Buttondown request failed:", err);
    return {
      status: "error",
      message: "Something went wrong on our side. Please try again in a minute.",
    };
  }

  if (res.ok) return CHECK_INBOX;

  let code;
  try {
    code = (await res.json())?.code;
  } catch {
    code = undefined;
  }

  if (ALREADY_SUBSCRIBED.has(code)) return CHECK_INBOX;

  if (code === "email_invalid" || code === "email_empty") {
    return { status: "error", message: "That email address doesn't look right." };
  }
  if (code === "email_blocked" || code === "ip_address_spammy" || code === "subscriber_blocked") {
    return {
      status: "error",
      message: "We couldn't add that address. Try a different one?",
    };
  }
  if (res.status === 429 || code === "rate_limited") {
    return {
      status: "error",
      message: "Lots of signups right now. Please try again in a minute.",
    };
  }

  if (res.status === 401) {
    console.error(
      "Buttondown rejected BUTTONDOWN_API_KEY (HTTP 401). Copy a fresh key from Buttondown → Settings → API into Vercel and redeploy.",
    );
  } else {
    console.error(`Buttondown rejected a signup: HTTP ${res.status} ${code ?? ""}`);
  }
  return {
    status: "error",
    message: "Something went wrong on our side. Please try again in a minute.",
  };
}

export async function subscribe(_prevState, formData) {
  const result = await addSubscriber(formData);
  // React resets the form after an action; hand the address back on
  // failure so the visitor doesn't have to type it again.
  if (result.status === "error") {
    return { ...result, email: String(formData.get("email") || "") };
  }
  return result;
}
