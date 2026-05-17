import { Home, Building2, Truck, Briefcase, Footprints, BedDouble } from "lucide-react";

const services = [
  { icon: Home, title: "Privat rengøring", desc: "Ugentlig, hver 14. dag eller månedligt — altid samme rengøringsassistent.", price: "Fra 299 kr/time" },
  { icon: Building2, title: "Erhvervsrengøring", desc: "Fleksible aftaler tilpasset jeres åbningstider, faste kontaktpersoner og rapportering.", price: "Fra 349 kr/time" },
  { icon: Truck, title: "Flytterengøring", desc: "Garanteret godkendt af udlejer eller vi kommer tilbage gratis.", price: "Fra 2 499 kr" },
  { icon: Briefcase, title: "Kontorrengøring", desc: "Aften- eller morgenservice der ikke forstyrrer arbejdsdagen.", price: "Fra 349 kr/time" },
  { icon: Footprints, title: "Trappevask", desc: "Faste intervaller, kvalitetstjek og fotodokumentation til ejer­foreningen.", price: "Tilbud" },
  { icon: BedDouble, title: "Airbnb rengøring", desc: "Turnaround mellem gæster, linned og restocking på 90 minutter.", price: "Fra 499 kr" },
];

export function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Services</p>
            <h2 className="mt-3 font-display text-4xl text-ink md:text-5xl">Rengøring der passer til dit liv — og din virksomhed.</h2>
          </div>
          <a href="/book" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
            Se alle services →
          </a>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, desc, price }) => (
            <article
              key={title}
              className="group relative flex flex-col gap-4 rounded-3xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/8 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-5" />
              </div>
              <div>
                <h3 className="text-xl text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
              <div className="mt-auto flex items-center justify-between border-t border-border pt-4 text-sm">
                <span className="font-medium text-ink">{price}</span>
                <a href="/book" className="text-primary opacity-0 transition-opacity group-hover:opacity-100">Book →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}