# Konton Labs — Website

Next.js 16 (App Router) + Tailwind CSS. Pages: Home, About and Privacy. Dark theme only for now, built so light mode can be added later without a rebuild (see "Adding light mode" below).

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Project structure

```
app/
  layout.js       -- root layout, fonts, header/footer wrapper
  page.js         -- Home / landing page
  about/page.js   -- About Us page
  privacy/page.js -- Privacy notice for the mailing list
  actions/subscribe.js -- server action: mailing list signup (Buttondown)
  globals.css     -- base styles, swirl glow, reduced-motion handling
components/
  Header.js       -- logo + nav
  Footer.js
  SignupForm.js   -- email signup form (used on Home and About)
  SwirlMark.js    -- the ambient rotating glow behind the hero
public/
  logo.png        -- current logo
```

## Design tokens (tailwind.config.js)

- `ink` #0B0F17 — background
- `gold` #C9A35A / `gold-bright` #F0D28A — primary accent
- `teal` #2F8F8A / `teal-bright` #4FB8B1 — secondary accent (from the swirl)
- `parchment` #F3EFE4 — body text
- `mist` #9AA5B1 — muted text
- Fonts: Fraunces (display) + Manrope (body), loaded via `next/font/google`

## Deploying (Vercel)

Already connected to this repo. Every push to `main` deploys automatically.
Domain is on Cloudflare — once Vercel gives DNS records, add them under Cloudflare's DNS tab (set proxy status to "DNS only" / grey cloud for the Vercel records, not proxied, otherwise SSL can conflict with Vercel's own).

## Mailing list

The signup form (`components/SignupForm.js`) calls the server action in
`app/actions/subscribe.js`, which adds the address to Buttondown through its API.
Visitors stay on the site; Buttondown sends the confirmation (double opt-in) email.

Spam protection: a hidden honeypot field, Buttondown's own checks, and Cloudflare
Turnstile once its keys are set.

Environment variables (set in Vercel → Settings → Environment Variables; copy
`.env.example` to `.env.local` for local work):

| Name | Where it comes from | Needed |
|---|---|---|
| `BUTTONDOWN_API_KEY` | Buttondown → Settings → API | Yes. Without it the form says signups aren't open yet. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare → Turnstile → your site | Optional, set together with the secret |
| `TURNSTILE_SECRET_KEY` | Cloudflare → Turnstile → your site | Optional, set together with the site key |

Mark the API key and Turnstile secret as Sensitive, and never paste a key into a
variable's comment field. `NEXT_PUBLIC_` values are built into the page, so redeploy
after changing the site key.

## Adding light mode later

Tailwind's `dark:` variant isn't wired up yet since dark is the only mode. To add light mode:
1. Set `darkMode: 'class'` in `tailwind.config.js`.
2. Wrap current color utilities with `dark:` (e.g. `bg-ink dark:bg-ink` becomes `bg-white dark:bg-ink`).
3. Add a toggle that sets a `dark` class on `<html>`.

Every color already goes through the token names above rather than raw hex in components, so this is a find-and-swap job, not a rebuild.

## Known placeholders / next steps

- Favicon is currently the full logo PNG — swap in a cropped icon once available.
- Logo colour is up for a tweak (too saturated against the dark background per Dan's note).
- No social links in the footer yet.
