import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { TradeSearchHero } from "@/components/TradeSearchHero";
import { HeroDemo } from "@/components/landing/HeroDemo";
import { TimeSaved } from "@/components/landing/TimeSaved";
import { LANDING_FAQ } from "@/seo/meta";
import { EARLY_ACCESS, OFFER } from "@/config/offer";

const STAGES = [
  { name: "Quoted", text: "Type or say the job. Check the lines, add your photos, send it as a link or PDF." },
  { name: "Accepted", text: "Your customer opens it on their phone, accepts with a tap and pays the deposit." },
  { name: "Booked in", text: "Drop it on the calendar by the hour or the day, with the payment window marked." },
  { name: "Invoiced", text: "When the work's done the quote becomes an invoice. Nothing typed twice." },
  { name: "Paid", text: "A pay-now link on every invoice, VAT worked out, ready for your accountant." },
];

const TRADES = [
  "Electricians", "Plumbers", "Gas engineers", "Plasterers", "Painters & decorators", "Carpenters",
  "Joiners", "Tilers", "Builders", "Roofers", "Bathroom fitters", "Kitchen fitters", "Landscapers",
  "Fencers", "Bricklayers", "Flooring fitters", "Heating engineers", "Groundworkers", "Window fitters",
  "Locksmiths", "Solar installers", "EV charger installers", "Air-con engineers", "Handymen",
];

const FEATURES = [
  {
    group: "Quoting",
    items: [
      "Quotes from a typed description or a voice note",
      "Live prices from UK merchants, with a link on every line",
      "Your own stock and prices used first",
      "Your hourly or day rate, markup and VAT status",
      "Anything we couldn't price is marked for you to check",
      "Templates for the jobs you do every week",
    ],
  },
  {
    group: "Jobs and customers",
    items: [
      "A link your customer can accept and pay a deposit from",
      "Site photos on the quote",
      "Calendar with jobs by the hour or the day",
      "Every customer's quotes, jobs and invoices in one place",
      "Branded PDFs with your logo and bank details",
      "Send by WhatsApp, text or email",
    ],
  },
  {
    group: "Money",
    items: [
      "Turn a quote into an invoice in one click",
      "Pay-now links through your own payment provider",
      "VAT worked out on every line",
      "Exports for Xero, QuickBooks and FreeAgent",
      "Quarterly VAT and profit reports",
      "See what's owed at a glance",
    ],
  },
];

/** The landing page itself — no data hooks, so it can also be prerendered at build time. */
export const LandingContent = ({ onSubscribe, subLoading = false }: { onSubscribe: (plan: "monthly" | "annual") => void; subLoading?: boolean }) => {
  const handleSubscribe = onSubscribe;
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <LandingBody handleSubscribe={handleSubscribe} subLoading={subLoading} />
      <Footer />
    </div>
  );
};


const LandingBody = ({ handleSubscribe, subLoading }: { handleSubscribe: (plan: "monthly" | "annual") => void; subLoading: boolean }) => {
  return (
      <main>
        {/* ── Hero: the job typed in, the quote that comes out ───────────── */}
        <section className="px-4 pt-24 sm:pt-36 pb-16 sm:pb-28">
          <div className="container mx-auto grid lg:grid-cols-[1.05fr_1fr] gap-14 lg:gap-16 items-center">
            <div className="max-w-xl">
              {EARLY_ACCESS && (
                <p className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 text-sm text-foreground">
                  <span className="font-semibold uppercase tracking-wide text-accent text-xs">{OFFER.badge}</span>
                  <span>Your {OFFER.short}</span>
                </p>
              )}
              <h1 className="text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.02] text-primary">
                Type the job.
                <br />
                Get a priced quote.
              </h1>
              <p className="mt-6 text-lg sm:text-xl leading-relaxed text-foreground/80 max-w-[34rem]">
                Describe the work in your own words. Quotable lists the materials, finds today's price
                for each one at UK merchants and works out your labour, ready to send in about a minute.
              </p>
              <p className="mt-3 text-lg text-foreground/80 max-w-[34rem]">
                Then book the job in, invoice it and keep your VAT straight, all in the same app.
              </p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:items-center">
                <Button asChild variant="accent" size="lg" className="h-12 px-7 text-base">
                  <Link to="/auth">{OFFER.button}</Link>
                </Button>
                <Button asChild variant="ghost" size="lg" className="h-12 px-5 text-base text-primary underline underline-offset-4 decoration-border hover:decoration-primary hover:bg-transparent">
                  <Link to="/auth?demo=true">Look around with sample data</Link>
                </Button>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">The sample account needs no sign-up.</p>
            </div>
            <HeroDemo />
          </div>
        </section>

        {/* ── The promise, as a real moment: edge to edge ───────────────── */}
        <section className="bg-primary">
          <div className="relative isolate overflow-hidden mx-auto max-w-[1440px]">
          <img
            src="/img/quote-on-the-way-to-the-van.webp"
            alt="A tradesperson sending a quote from his phone as he walks back to his van after seeing a job"
            width={1264} height={848} loading="lazy" decoding="async"
            className="block h-72 sm:h-96 w-full object-cover object-[62%_center] md:absolute md:inset-0 md:-z-10 md:h-full"
          />
          {/* phones: photo on top, a short fade into the navy text below; desktop: words over the photo */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-72 sm:h-96 bg-gradient-to-t from-primary via-transparent to-transparent md:hidden" />
          <div className="pointer-events-none hidden md:block absolute inset-0 -z-10 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent" />
          <div className="container mx-auto px-4 md:min-h-[40rem] flex md:items-center pt-2 pb-14 md:py-20">
            <div className="max-w-md text-white">
              <h2 className="text-3xl sm:text-[2.9rem] leading-[1.05] text-white">Quote sent before you've reached the van.</h2>
              <p className="mt-5 text-lg text-white/85">
                You've just seen the job. Say what it needs into your phone on the way out, check the lines, and it's in your
                customer's inbox while the job's still fresh in their mind. No notepad, no kitchen table at 10pm.
              </p>
              <p className="mt-4 text-lg font-semibold text-white">The first proper quote often wins the work.</p>
            </div>
          </div>
            {/* big screens: the photo stops at 1440 px and fades into the navy either side */}
            <div className="pointer-events-none -z-10 hidden min-[1440px]:block absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-primary to-transparent" />
            <div className="pointer-events-none -z-10 hidden min-[1440px]:block absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-primary to-transparent" />
          </div>
        </section>

        {/* ── The time it gives back ─────────────────────────────────────── */}
        <TimeSaved />

        {/* ── One job, start to finish (a real sequence, so it reads as one) ─ */}
        <section className="px-4 py-24 sm:py-32">
          <div className="container mx-auto">
            <h2 className="text-3xl sm:text-[2.75rem] leading-tight text-primary max-w-2xl">One job, start to finish</h2>
            <p className="mt-4 text-lg text-foreground/75 max-w-xl">
              The same quote carries on through the whole job, so you never copy details from one app to another.
            </p>
            <ol className="job-track mt-14 grid gap-10 md:gap-6 md:grid-cols-5">
              {STAGES.map((s, i) => (
                <li key={s.name} className="relative md:pt-9">
                  <span aria-hidden className={`job-track-dot ${i === STAGES.length - 1 ? "is-last" : ""}`} />
                  <h3 className="text-xl text-primary">{s.name}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-foreground/75">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <div className="bg-primary">
          <div className="relative mx-auto max-w-[1440px]">
        <img
          src="/img/electrician-on-site.webp"
          alt="An electrician fitting a socket in a terraced house on a rainy day, his van parked outside"
          width={1264} height={848} loading="lazy" decoding="async"
          className="block w-full h-[22rem] sm:h-[30rem] lg:h-[36rem] object-cover object-[45%_30%]"
        />
            {/* big screens: the photo stops at 1440 px and fades into the navy either side */}
            <div className="pointer-events-none hidden min-[1440px]:block absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-primary to-transparent" />
            <div className="pointer-events-none hidden min-[1440px]:block absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-primary to-transparent" />
          </div>
        </div>
        {/* ── Trades, set as type ────────────────────────────────────────── */}
        <section className="px-4 py-24 sm:py-28 bg-primary text-primary-foreground">
          <div className="container mx-auto">
            <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
              <div>
                <h2 className="text-3xl sm:text-[2.75rem] leading-tight text-white">Made for the trades</h2>
                <p className="mt-4 text-lg text-white/70 max-w-sm">
                  Any job, any trade. If you price materials and time, Quotable will quote it.
                </p>
                <div className="mt-8 max-w-sm [&_input]:bg-white [&_input]:text-foreground [&_p]:text-white/60">
                  <TradeSearchHero />
                </div>
              </div>
              <p className="font-heading text-[1.45rem] sm:text-[1.9rem] leading-[1.3] text-white/85" style={{ fontWeight: 420 }}>
                {TRADES.map((t, i) => (
                  <span key={t}>
                    {t}
                    {i < TRADES.length - 1 && <span className="text-accent-light">, </span>}
                  </span>
                ))}
                <span className="text-white/50"> and more.</span>
              </p>
            </div>
          </div>
        </section>

        {/* ── Where the prices come from ─────────────────────────────────── */}
        <section className="bg-background px-4">
          <div className="container mx-auto py-8 sm:py-10 flex flex-col md:flex-row items-center justify-center gap-3 md:gap-10 text-center">
            <p className="text-sm text-muted-foreground shrink-0">Prices checked live at</p>
            <ul className="flex flex-wrap justify-center gap-x-10 gap-y-2 font-heading text-lg sm:text-xl text-primary">
              <li>Toolstation</li>
              <li>Wickes</li>
              <li>Travis Perkins</li>
              <li className="text-muted-foreground font-normal font-sans text-base self-center" style={{ fontStretch: "100%" }}>
                and your own price list
              </li>
            </ul>
          </div>
        </section>

        {/* ── The quote itself, on the bench: photo fades into navy ──────── */}
        <section className="bg-primary text-white">
          <div className="grid md:grid-cols-2 mx-auto max-w-[1440px]">
          <div className="relative">
            <img
              src="/img/quotable-quote-on-a-workbench.webp"
              alt="A phone showing a finished Quotable quote, on a workbench beside a tape measure, pencil, spirit level and notepad"
              width={1400} height={1400} loading="lazy" decoding="async"
              className="block w-full h-full max-h-[46rem] object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-primary" />
              <div className="pointer-events-none hidden min-[1440px]:block absolute inset-y-0 left-0 w-40 bg-gradient-to-r from-primary to-transparent" />
          </div>
          <div className="px-6 sm:px-12 lg:px-20 pb-16 pt-6 md:py-0 flex flex-col justify-center">
            <h2 className="text-3xl sm:text-[2.75rem] leading-tight text-white max-w-md">Every line priced. Every price linked.</h2>
            <p className="mt-5 text-lg text-white/80 max-w-md">
              Each material is priced from the merchant's own product page, with a link so you can check it. Labour is worked out at
              your rate. You check it, change what you like, and send.
            </p>
            <p className="mt-4 text-lg text-white/80 max-w-md">
              When they accept, book it in. When it's done, turn it into an invoice. Nothing typed twice.
            </p>
          </div>
          </div>
        </section>

        {/* ── After the quote: invoicing, scheduling, tax ─────────────────── */}
        <section className="px-4 pt-24 sm:pt-32">
          <div className="container mx-auto">
            <h2 className="text-3xl sm:text-[2.75rem] leading-tight text-primary max-w-2xl">And everything after the quote</h2>
            <p className="mt-4 text-lg text-foreground/75 max-w-xl">
              The quote is where it starts. Quotable also runs your diary, your invoices and your VAT, so you're not paying for three
              apps or keeping a spreadsheet on the side.
            </p>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  name: "Invoicing",
                  line: "The accepted quote becomes the invoice in one click.",
                  points: ["Branded PDF with your logo and bank details", "A pay-now link through your own payment provider", "Paid, pending and overdue, all in one list"],
                  to: "/invoicing-software", link: "More on invoicing",
                },
                {
                  name: "Scheduling",
                  line: "Drag an accepted quote onto the calendar and it's booked in.",
                  points: ["Book by the hour or by the day", "Colour-coded: quoted, booked, done, paid, overdue", "Payment windows shaded, so you know who to chase"],
                  to: "/job-management-software", link: "More on scheduling",
                },
                {
                  name: "Tax and VAT",
                  line: "VAT is worked out on every line, and the totals are kept for you.",
                  points: ["Quarterly VAT and profit reports", "Exports for Xero, QuickBooks and FreeAgent", "Records ready for Making Tax Digital software"],
                  to: "/guides/making-tax-digital-for-tradespeople", link: "Making Tax Digital explained",
                },
              ].map((p) => (
                <article key={p.name} className="flex flex-col rounded-md border border-border bg-card p-7 sm:p-8 shadow-sm">
                  <h3 className="font-heading text-2xl text-primary">{p.name}</h3>
                  <p className="mt-3 text-[1.05rem] leading-relaxed text-foreground/85">{p.line}</p>
                  <ul className="mt-5 space-y-2.5 text-[0.98rem] text-foreground/80">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex gap-2.5"><span aria-hidden className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{pt}</li>
                    ))}
                  </ul>
                  <Link to={p.to} className="mt-auto pt-6 text-sm font-semibold text-primary underline underline-offset-4 decoration-border hover:decoration-primary">{p.link}</Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── What's in it ──────────────────────────────────────────────── */}
        <section className="px-4 py-24 sm:py-32">
          <div className="container mx-auto">
            <h2 className="text-3xl sm:text-[2.75rem] leading-tight text-primary max-w-2xl">Everything that's included</h2>
            <div className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10">
              {FEATURES.map((f) => (
                <div key={f.group}>
                  <h3 className="text-lg text-primary pb-3 border-b-2 border-primary">{f.group}</h3>
                  <ul className="mt-1">
                    {f.items.map((item) => (
                      <li key={item} className="py-3 border-b border-border text-[0.98rem] leading-snug text-foreground/85">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Pricing: one sheet ────────────────────────────────────────── */}
        <section id="pricing" className="mb-24 sm:mb-32 px-4 py-20 sm:py-28 bg-primary scroll-mt-24">
          <div className="container mx-auto">
            <div className="rounded-md border border-border bg-card shadow-md grid md:grid-cols-[1.2fr_1fr_1fr]">
              <div className="p-8 sm:p-10 border-b md:border-b-0 md:border-r border-border">
                <h2 className="text-3xl sm:text-4xl leading-tight text-primary">One plan, everything included</h2>
                <p className="mt-4 text-foreground/75 leading-relaxed">
                  Up to 60 AI quotes a day, with unlimited invoices and customers. {OFFER.line}
                </p>
              </div>
              <div className="p-8 sm:p-10 border-b md:border-b-0 md:border-r border-border flex flex-col">
                <p className="text-sm text-muted-foreground">Monthly</p>
                <p className="mt-2 font-heading text-5xl text-primary tabular">£14.99</p>
                <p className="text-sm text-muted-foreground mt-1">a month after your {OFFER.short.replace("first ", "")}</p>
                <Button variant="outline" size="lg" className="w-full h-12 mt-8"
                  onClick={() => handleSubscribe("monthly")} disabled={subLoading}>
                  {OFFER.cta}
                </Button>
              </div>
              <div className="p-8 sm:p-10 flex flex-col">
                <p className="text-sm text-muted-foreground">Yearly</p>
                <p className="mt-2 font-heading text-5xl text-primary tabular">£159.99</p>
                <p className="text-sm text-muted-foreground mt-1">a year, which saves £19.89</p>
                <Button variant="accent" size="lg" className="w-full h-12 mt-8"
                  onClick={() => handleSubscribe("annual")} disabled={subLoading}>
                  {OFFER.cta}
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* ── Who's behind it: one person, in plain words ───────────────── */}
        <section className="px-4 pb-24 sm:pb-32">
          <div className="container mx-auto max-w-3xl border-l-4 border-accent pl-6 sm:pl-10">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Who's behind it</p>
            <p className="mt-4 font-heading text-2xl sm:text-3xl leading-snug text-primary">
              Quotable is built and run by one person, not a big software company.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-foreground/80">
              I trained in carpentry before I moved into design and development, and I watched someone close to me spend their
              evenings writing quotes after a full day's work, often for jobs they didn't win. Quotable is built to give that time back.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-foreground/80">
              Every message to <a href="mailto:support@quotable.uk" className="underline underline-offset-4 hover:text-primary">support@quotable.uk</a> comes
              straight to me, and what you tell me shapes what gets built next.
            </p>
            <p className="mt-6 font-heading text-primary">Harrison, founder</p>
          </div>
        </section>

        {/* ── Questions (mirrors the FAQ structured data) ──────────────── */}
        <section className="px-4 pb-24 sm:pb-32">
          <div className="container mx-auto grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
            <div>
              <h2 className="text-3xl sm:text-[2.75rem] leading-tight text-primary">Questions</h2>
              <p className="mt-4 text-foreground/75 max-w-sm">
                Or read our <Link to="/guides" className="underline underline-offset-4">pricing guides</Link> and{" "}
                <Link to="/quote-templates" className="underline underline-offset-4">free quote templates</Link>.
              </p>
            </div>
            <dl className="border-t-2 border-primary">
              {LANDING_FAQ.map(([q, a]) => (
                <div key={q} className="py-5 border-b border-border">
                  <dt className="font-heading text-lg text-primary" style={{ fontStretch: "105%" }}>{q}</dt>
                  <dd className="mt-2 leading-relaxed text-foreground/80 max-w-2xl">{a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Close ─────────────────────────────────────────────────────── */}
        <section className="px-4 pb-24 sm:pb-32">
          <div className="container mx-auto border-t-2 border-primary pt-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <h2 className="text-3xl sm:text-5xl leading-[1.05] text-primary max-w-3xl">
              Price the job before you're back in the van.
            </h2>
            <Button asChild variant="accent" size="lg" className="h-12 px-7 text-base shrink-0">
              <Link to="/auth">{OFFER.button}</Link>
            </Button>
          </div>
        </section>
      </main>
  );
};

