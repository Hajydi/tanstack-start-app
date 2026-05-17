import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";

const SERVICE_RATES: Record<string, { label: string; base: number; perSqm: number; unit: string }> = {
  privat: { label: "Privat rengøring", base: 0, perSqm: 7, unit: "kr / besøg" },
  erhverv: { label: "Erhvervsrengøring", base: 0, perSqm: 8, unit: "kr / besøg" },
  flytte: { label: "Flytterengøring", base: 1499, perSqm: 14, unit: "kr fast pris" },
  airbnb: { label: "Airbnb rengøring", base: 299, perSqm: 5, unit: "kr / turnaround" },
};

const EXTRAS = [
  { id: "vinduer", label: "Vinduespudsning", price: 199 },
  { id: "ovn", label: "Ovn indvendigt", price: 149 },
  { id: "koeleskab", label: "Køleskab indvendigt", price: 129 },
  { id: "stryg", label: "Strygning (1 time)", price: 249 },
];

export function PriceCalculator() {
  const [service, setService] = useState<keyof typeof SERVICE_RATES>("privat");
  const [sqm, setSqm] = useState(75);
  const [extras, setExtras] = useState<string[]>([]);

  const total = useMemo(() => {
    const r = SERVICE_RATES[service];
    const extrasSum = extras.reduce((s, id) => s + (EXTRAS.find((e) => e.id === id)?.price ?? 0), 0);
    return Math.round(r.base + r.perSqm * sqm + extrasSum);
  }, [service, sqm, extras]);

  return (
    <section id="beregner" className="py-20 md:py-28">
      <div className="container-page">
        <div className="grid items-stretch gap-8 rounded-[2rem] border border-border bg-card p-6 shadow-xl shadow-primary/5 md:p-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Live prisberegner</p>
            <h2 className="mt-3 font-display text-4xl text-ink md:text-5xl">Få et estimat på sekunder.</h2>
            <p className="mt-3 max-w-md text-muted-foreground">Ingen skjulte gebyrer. Justér nedenfor — prisen opdaterer sig i realtid.</p>

            <div className="mt-8 space-y-6">
              <div>
                <label className="text-sm font-medium text-ink">Service</label>
                <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {Object.entries(SERVICE_RATES).map(([key, val]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setService(key as keyof typeof SERVICE_RATES)}
                      className={`rounded-xl border px-3 py-2 text-sm transition-all ${
                        service === key
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      {val.label.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-ink">Størrelse</label>
                  <span className="text-sm tabular-nums text-muted-foreground">{sqm} m²</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={400}
                  step={5}
                  value={sqm}
                  onChange={(e) => setSqm(Number(e.target.value))}
                  className="mt-3 w-full accent-primary"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-ink">Tilkøb</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {EXTRAS.map((e) => {
                    const active = extras.includes(e.id);
                    return (
                      <button
                        key={e.id}
                        type="button"
                        onClick={() =>
                          setExtras((cur) => (active ? cur.filter((x) => x !== e.id) : [...cur, e.id]))
                        }
                        className={`rounded-full border px-4 py-2 text-sm transition-all ${
                          active
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border text-muted-foreground hover:border-primary/40"
                        }`}
                      >
                        {e.label} · {e.price} kr
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <aside className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-ink p-8 text-background">
            <div className="absolute -right-12 -top-12 size-48 rounded-full bg-accent/30 blur-3xl" />
            <div className="relative">
              <p className="text-sm uppercase tracking-[0.18em] text-background/60">Estimeret pris</p>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-6xl tabular-nums text-background">{total.toLocaleString("da-DK")}</span>
                <span className="text-background/70">{SERVICE_RATES[service].unit}</span>
              </div>
              <p className="mt-4 text-sm text-background/70">
                Inkl. miljøvenlige produkter, forsikret service og tilfredshedsgaranti.
              </p>
            </div>
            <div className="relative mt-8 space-y-3">
              <Link
                to="/book"
                className="flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-transform hover:scale-[1.02]"
              >
                Book denne pakke
              </Link>
              <Link
                to="/book"
                className="flex items-center justify-center rounded-full border border-background/20 px-6 py-3 text-sm text-background/80 transition-colors hover:bg-background/10"
              >
                Få skræddersyet tilbud
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}