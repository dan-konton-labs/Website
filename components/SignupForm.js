export default function SignupForm({ id = "notify", inputId = "bd-email" }) {
  return (
    <div id={id} className="mx-auto mt-7 max-w-md scroll-mt-28">
      <form
        action="https://buttondown.com/api/emails/embed-subscribe/kontonlabs"
        method="post"
        className="group relative flex flex-col gap-2.5 rounded-xl border border-white/10 bg-ink2/75 p-2 shadow-[0_16px_42px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md transition-colors focus-within:border-gold/50 focus-within:shadow-[0_0_0_1px_rgba(237,212,147,0.22),0_20px_48px_-20px_rgba(43,104,122,0.45)] sm:flex-row"
      >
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
          className="w-full flex-1 rounded-lg bg-transparent px-3.5 py-2.5 font-body text-sm text-parchment placeholder:text-mist/60 outline-none"
        />
        <input type="hidden" value="1" name="embed" />
        <button
          type="submit"
          className="btn-gold-craft whitespace-nowrap rounded-lg px-5 py-2.5 font-body text-sm font-semibold text-ink"
        >
          Notify me
        </button>
      </form>
      <p className="mt-3 font-body text-xs text-mist/75">
        One email when we launch. No spam, no list-selling, unsubscribe any
        time.
      </p>
    </div>
  );
}
