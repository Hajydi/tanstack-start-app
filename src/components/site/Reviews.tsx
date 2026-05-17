import { Star } from "lucide-react";

const reviews = [
  {
    name: "Camilla H.",
    role: "Privatkunde, Frederiksberg",
    text: "Jeg har prøvet flere rengøringsfirmaer — Moviren er noget for sig. Diskrete, grundige og hver gang i topform.",
  },
  {
    name: "Jonas R.",
    role: "CEO, Northwind Studio",
    text: "Vi gik fra at have rengøring som irritation til at have det som en ikke-eksisterende bekymring. Det taler for sig selv.",
  },
  {
    name: "Mette S.",
    role: "Airbnb-vært, Indre By",
    text: "Turnaround på 90 minutter, foto efter rengøring og altid klar til næste gæst. Helt nyt niveau.",
  },
  {
    name: "Andreas K.",
    role: "Privatkunde, Hellerup",
    text: "Den samme person hver uge, app-styring og en pris jeg kan stole på. Præcis det jeg ledte efter.",
  },
];

export function Reviews() {
  return (
    <section id="anmeldelser" className="bg-surface py-20 md:py-28">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Anmeldelser</p>
            <h2 className="mt-3 font-display text-4xl text-ink md:text-5xl">Kunder der vendte tilbage — og blev.</h2>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-accent text-accent" />
              ))}
            </div>
            4,9 / 5 baseret på 480+ anmeldelser
          </div>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <figure key={r.name} className="flex flex-col rounded-3xl border border-border bg-card p-6">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-ink">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="text-sm font-medium text-ink">{r.name}</div>
                <div className="text-xs text-muted-foreground">{r.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}