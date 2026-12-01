// "How much time would you get back?" calculator for the landing page.
// Honest assumptions, shown on the page: Quotable takes about 5 minutes a quote
// (a minute to generate, a few to check and send), over 46 working weeks a year.
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { OFFER } from "@/config/offer";

const QUOTABLE_MINUTES = 5;
const WORKING_WEEKS = 46;
const EVENING_HOURS = 3;

const Slider = ({ id, label, value, min, max, step, onChange, format }: {
  id: string; label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; format: (v: number) => string;
}) => (
  <div>
    <div className="flex items-baseline justify-between gap-4">
      <label htmlFor={id} className="font-medium text-foreground">{label}</label>
      <output htmlFor={id} className="font-heading text-xl text-primary tabular">{format(value)}</output>
    </div>
    <input
      id={id} type="range" min={min} max={max} step={step} value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="mt-3 w-full h-2 cursor-pointer accent-[hsl(var(--accent))]"
    />
    <div className="mt-1 flex justify-between text-xs text-muted-foreground tabular"><span>{format(min)}</span><span>{format(max)}</span></div>
  </div>
);

export const TimeSaved = () => {
  const [quotes, setQuotes] = useState(6);
  const [minutes, setMinutes] = useState(45);
  const [rate, setRate] = useState(40);

  const savedPerQuote = Math.max(0, minutes - QUOTABLE_MINUTES);
  const hoursWeek = (quotes * savedPerQuote) / 60;
  const hoursYear = Math.round(hoursWeek * WORKING_WEEKS);
  const evenings = Math.round(hoursYear / 12 / EVENING_HOURS);
  const value = Math.round((hoursYear * rate) / 10) * 10;

  return (
    <section id="time-saved" className="px-4 py-24 sm:py-32 scroll-mt-24">
      <div className="container mx-auto grid lg:grid-cols-[1fr_1fr] gap-12 lg:gap-16 items-center">
        <div>
          <h2 className="text-3xl sm:text-[2.75rem] leading-tight text-primary max-w-xl">How many evenings do your quotes cost you?</h2>
          <p className="mt-4 text-lg text-foreground/75 max-w-lg">
            Most tradespeople price jobs after a full day on the tools: looking up materials, adding up, typing it out.
            Move the sliders to see what that adds up to.
          </p>
          <div className="mt-10 space-y-8 max-w-lg">
            <Slider id="ts-quotes" label="Quotes you write a week" value={quotes} min={1} max={30} step={1} onChange={setQuotes} format={(v) => String(v)} />
            <Slider id="ts-minutes" label="Time each quote takes you now" value={minutes} min={10} max={120} step={5} onChange={setMinutes} format={(v) => (v >= 60 ? `${Math.floor(v / 60)} h ${v % 60 ? `${v % 60} min` : ""}`.trim() : `${v} min`)} />
            <Slider id="ts-rate" label="What your time is worth" value={rate} min={20} max={80} step={5} onChange={setRate} format={(v) => `£${v}/h`} />
          </div>
        </div>

        <div className="rounded-md bg-primary text-primary-foreground p-7 sm:p-10 shadow-lg" aria-live="polite">
          <p className="text-sm uppercase tracking-wide text-white/60">With Quotable you'd get back</p>
          <p className="mt-3 font-heading text-[clamp(3rem,7vw,5rem)] leading-none text-white tabular">{hoursYear} hours</p>
          <p className="mt-2 text-lg text-white/80">a year, about <strong className="text-white">{evenings} {evenings === 1 ? "evening" : "evenings"} a month</strong>.</p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-white/15 pt-6">
            <div>
              <dt className="text-sm text-white/60">Each week</dt>
              <dd className="mt-1 font-heading text-2xl text-white tabular">{hoursWeek.toFixed(1)} h</dd>
            </div>
            <div>
              <dt className="text-sm text-white/60">Worth, each year</dt>
              <dd className="mt-1 font-heading text-2xl text-accent-light tabular">£{value.toLocaleString("en-GB")}</dd>
            </div>
          </dl>
          <p className="mt-6 text-sm leading-relaxed text-white/60">
            Quotable takes about {QUOTABLE_MINUTES} minutes a quote: a minute to work it out, a few to check it and send. Based on {WORKING_WEEKS} working weeks a year.
          </p>
          <Button asChild variant="accent" size="lg" className="mt-8 h-12 px-7 text-base w-full sm:w-auto">
            <Link to="/auth">{OFFER.button}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
};
