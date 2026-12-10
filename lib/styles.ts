const pressable =
  "transition duration-200 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98]";
const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-home-teal";

export const bookingButtonClass = `inline-flex items-center justify-center gap-2 rounded-xl bg-home-coral px-7 py-3.5 font-semibold text-home-bg shadow-sm ${pressable} ${focusRing}`;

export const secondaryButtonClass = `inline-flex items-center justify-center gap-2 rounded-xl border-2 border-home-teal px-7 py-3.5 font-semibold text-home-teal hover:bg-home-aqua ${pressable} ${focusRing}`;

export const eyebrowClass =
  "text-sm font-semibold uppercase tracking-widest text-home-teal";

export const sectionTitleClass =
  "mt-3 font-home-heading text-3xl font-bold leading-tight text-home-deep md:text-4xl";

export const cardClass = `rounded-2xl border border-home-teal/15 bg-home-bg/80 p-6 shadow-sm md:p-8 ${pressable}`;

export const pageHeroClass = "relative isolate overflow-hidden bg-home-aqua/50 px-5 py-20 md:py-24";

export const pageTitleClass =
  "mt-3 font-home-heading text-4xl font-bold leading-tight text-home-deep md:text-5xl";

export const labelClass = "mb-1.5 block text-sm font-semibold text-home-deep";

export const fieldClass =
  "w-full rounded-xl border border-home-teal/25 bg-home-bg px-4 py-3 text-home-text placeholder:text-home-text/50 focus:border-home-teal focus:outline-none focus:ring-2 focus:ring-home-teal/40";
