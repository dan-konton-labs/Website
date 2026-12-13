"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { subscribe } from "../app/actions/subscribe";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const TURNSTILE_SCRIPT =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

// Loads Cloudflare's Turnstile script once per page, however many forms ask.
let turnstileReady;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!turnstileReady) {
    turnstileReady = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = TURNSTILE_SCRIPT;
      script.async = true;
      script.onload = () => resolve(window.turnstile);
      script.onerror = () => {
        turnstileReady = undefined;
        reject(new Error("Turnstile failed to load"));
      };
      document.head.appendChild(script);
    });
  }
  return turnstileReady;
}

// Renders inside the <form>, so Turnstile's hidden
// `cf-turnstile-response` input is submitted with the email.
function Turnstile({ resetKey }) {
  const box = useRef(null);
  const widgetId = useRef(null);

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || !turnstile || !box.current) return;
        widgetId.current = turnstile.render(box.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "dark",
          appearance: "interaction-only",
        });
      })
      .catch((err) => console.error(err));
    return () => {
      cancelled = true;
      if (widgetId.current != null && window.turnstile) {
        window.turnstile.remove(widgetId.current);
        widgetId.current = null;
      }
    };
  }, []);

  // A Turnstile token works once: get a fresh one after each failed try.
  useEffect(() => {
    if (resetKey && widgetId.current != null && window.turnstile) {
      window.turnstile.reset(widgetId.current);
    }
  }, [resetKey]);

  return <div ref={box} className="flex justify-center empty:hidden" />;
}

const initialState = { status: "idle", message: "" };

export default function SignupForm({ id = "notify", inputId = "bd-email" }) {
  const [state, formAction, pending] = useActionState(subscribe, initialState);
  const done = state.status === "success";
  const failed = state.status === "error";

  return (
    <div id={id} className="mx-auto mt-7 max-w-md scroll-mt-28">
      {done ? (
        <p
          role="status"
          className="rounded-xl border border-gold/40 bg-ink2/75 px-5 py-4 font-body text-sm text-parchment shadow-[0_16px_42px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md"
        >
          {state.message}
        </p>
      ) : (
        <form action={formAction} className="flex flex-col gap-2.5">
          <div className="group relative flex flex-col gap-2.5 rounded-xl border border-white/10 bg-ink2/75 p-2 shadow-[0_16px_42px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md transition-colors focus-within:border-gold/50 focus-within:shadow-[0_0_0_1px_rgba(237,212,147,0.22),0_20px_48px_-20px_rgba(43,104,122,0.45)] sm:flex-row">
            <label htmlFor={inputId} className="sr-only">
              Email address
            </label>
            <input
              id={inputId}
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              defaultValue={state.email ?? ""}
              aria-invalid={failed || undefined}
              aria-describedby={`${inputId}-msg`}
              className="w-full flex-1 rounded-lg bg-transparent px-3.5 py-2.5 font-body text-sm text-parchment placeholder:text-mist/60 outline-none"
            />
            <button
              type="submit"
              disabled={pending}
              className="btn-gold-craft whitespace-nowrap rounded-lg px-5 py-2.5 font-body text-sm font-semibold text-ink disabled:cursor-wait disabled:opacity-70"
            >
              {pending ? "Joining…" : "Notify me"}
            </button>
          </div>

          {/* Honeypot: hidden from people and screen readers, tempting to bots. */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] h-px w-px overflow-hidden"
          >
            <label htmlFor={`${inputId}-company`}>Company</label>
            <input
              id={`${inputId}-company`}
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {TURNSTILE_SITE_KEY ? (
            <Turnstile resetKey={failed ? state : null} />
          ) : null}
        </form>
      )}

      <p
        id={`${inputId}-msg`}
        role={failed ? "alert" : undefined}
        className={`mt-3 font-body text-xs ${
          failed ? "text-gold-bright" : "text-mist/75"
        }`}
      >
        {failed ? (
          state.message
        ) : (
          <>
            Launch news and the odd update. No spam, no list-selling,
            unsubscribe any time.{" "}
            <Link
              href="/privacy"
              className="underline decoration-white/20 underline-offset-2 transition-colors hover:text-gold-bright"
            >
              Privacy
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
