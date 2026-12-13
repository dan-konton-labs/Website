import { CelestialSpark } from "../../components/KontonMotifs";

export const metadata = {
  title: "Privacy — Konton Labs",
  description: "What Konton Labs does with your email address, and your rights.",
};

// Change this if replies should go to a different inbox.
const CONTACT_EMAIL = "hello@kontonlabs.com";
const UPDATED = "13 December 2026";

function Section({ title, children }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-2xl font-medium text-parchment">
        {title}
      </h2>
      <div className="mt-3 space-y-3 font-body text-base leading-relaxed text-mist">
        {children}
      </div>
    </section>
  );
}

export default function Privacy() {
  const mail = (
    <a
      href={`mailto:${CONTACT_EMAIL}`}
      className="text-gold-bright underline decoration-gold/30 underline-offset-2 hover:decoration-gold-bright"
    >
      {CONTACT_EMAIL}
    </a>
  );

  return (
    <div className="relative mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <p className="mb-4 inline-flex items-center gap-2 font-body text-xs uppercase tracking-[0.22em] text-gold-bright">
        <CelestialSpark className="h-3 w-3 text-teal-luminous" />
        Privacy
      </p>
      <h1 className="font-display text-4xl font-semibold tracking-tight text-parchment sm:text-5xl">
        Your email, plainly
      </h1>
      <p className="mt-6 font-body text-lg leading-relaxed text-mist">
        Konton Labs only collects what it needs to send you updates, and
        nothing is sold or shared for marketing. Last updated {UPDATED}.
      </p>

      <Section title="What we collect">
        <p>
          When you join the mailing list we store your email address, when you
          signed up, the page you signed up from, and the IP address your
          request came from. The IP address is used to block spam signups and
          to estimate your country. We also record whether you open or click
          our emails, so we know what people find useful.
        </p>
        <p>
          This site does not use advertising or analytics cookies.
        </p>
      </Section>

      <Section title="Why, and on what basis">
        <p>
          We use your details only to send the emails you asked for: launch
          news and occasional updates about Konton Labs and its open-source
          apps. The legal basis is your consent, which you give by signing up
          and confirming through the link we email you. You can withdraw it at
          any time.
        </p>
      </Section>

      <Section title="Who handles it for us">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-parchment">Buttondown</strong> stores the
            mailing list and sends the emails. It is based in the United
            States.
          </li>
          <li>
            <strong className="text-parchment">Cloudflare Turnstile</strong>{" "}
            checks that the signup form is used by a person, not a bot.
          </li>
          <li>
            <strong className="text-parchment">Vercel</strong> hosts this
            website.
          </li>
        </ul>
        <p>
          Each of them handles data under its own privacy terms and only to
          provide its service to us.
        </p>
      </Section>

      <Section title="How long we keep it">
        <p>
          Until you unsubscribe. After that your address is kept on a
          suppression list only so that you are never emailed again by
          mistake. Ask us and we will delete it completely.
        </p>
      </Section>

      <Section title="Your rights">
        <p>
          Every email has an unsubscribe link. You can also ask to see,
          correct or delete the data we hold about you by writing to {mail}.
          If you are unhappy with how we handle your data you can complain to
          the UK Information Commissioner&rsquo;s Office at ico.org.uk.
        </p>
      </Section>
    </div>
  );
}
