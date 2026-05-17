import { Check } from "lucide-react";

const plans = [
  {
    name: "Privat",
    price: "299",
    unit: "kr/time",
    desc: "Ugentlig eller fast turnusrengøring i hjemmet.",
    features: ["Fast rengøringsassistent", "Miljøvenlige produkter", "Fleksibel ombooking", "Tilfredshedsgaranti"],
  },
  {
    name: "Erhverv",
    price: "349",
    unit: "fra kr/time",
    desc: "Skræddersyede løsninger til kontorer, butikker og lokaler.",
    features: ["Fast kontaktperson", "Aften- og morgenservice", "Månedlig rapportering", "Skalerbart team"],
    highlight: true,
  },
  {
    name: "Flytterengøring",
    price: "2 499",
    unit: "fra kr",
    desc: "Godkendelses­garanti — vi kommer gratis tilbage hvis nødvendigt.",
    features: ["Komplet tjekliste", "Vinduer ud- og indvendigt", "Hvidevarer indvendigt", "Klar til aflevering"],
  },
  {
    name: "Airbnb",
    price: "499",
    unit: "fra kr",
    desc: "Turnaround mellem gæster — på 90 minutter.",
    features: ["Linnedskift inkl.", "Restocking", "Foto efter rengøring", "Same-day booking"],
  },
];

export function Pricing() {
  return (
    <section id="priser" className="bg-surface py-20 md:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Priser</p>
          <h2 className="mt-3 font-display text-4xl text-ink md:text-5xl">Gennemsigtige priser. Ingen overraskelser.</h2>
          <p className="mt-4 text-muted-foreground">Alle priser er inkl. moms, materialer og forsikring.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-3xl border p-7 transition-all ${
                p.highlight
                  ? "border-primary bg-primary text-primary-foreground shadow-2xl shadow-primary/20"
                  : "border-border bg-card text-card-foreground"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className={`text-lg ${p.highlight ? "text-primary-foreground" : "text-ink"}`}>{p.name}</h3>
                {p.highlight && (
                  <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                    Populær
                  </span>
                )}
              </div>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl tabular-nums">{p.price}</span>
                <span className={p.highlight ? "text-primary-foreground/75" : "text-muted-foreground"}>{p.unit}</span>
              </div>
              <p className={`mt-3 text-sm ${p.highlight ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {p.desc}
              </p>
              <ul className="mt-6 space-y-2.5 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className={`mt-0.5 size-4 ${p.highlight ? "text-accent" : "text-primary"}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="/book"
                className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition-transform hover:scale-[1.02] ${
                  p.highlight
                    ? "bg-accent text-accent-foreground"
                    : "bg-ink text-background"
                }`}
              >
                Vælg {p.name.toLowerCase()}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}