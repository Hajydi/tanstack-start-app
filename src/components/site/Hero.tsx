import heroImg from "@/assets/hero-interior.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-accent" />
            Tilgængelig i hele København & omegn
          </div>
          <h1 className="mt-6 font-display text-5xl leading-[1.05] text-balance text-ink sm:text-6xl md:text-7xl">
            Professionel rengøring <em className="italic text-primary">uden besvær.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Moviren leverer moderne rengøring til private og virksomheder — hurtigt, fleksibelt og professionelt. Book på 30 sekunder, fast pris, tilfredshedsgaranti.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/book"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/15 transition-transform hover:scale-[1.02]"
            >
              Book nu
            </a>
            <a
              href="#beregner"
              className="inline-flex items-center justify-center rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-secondary"
            >
              Få tilbud
            </a>
          </div>
          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 text-sm">
            <div>
              <dt className="text-muted-foreground">Kunder</dt>
              <dd className="mt-1 font-display text-2xl text-ink">2 400+</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Vurdering</dt>
              <dd className="mt-1 font-display text-2xl text-ink">4,9 ★</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Respons</dt>
              <dd className="mt-1 font-display text-2xl text-ink">&lt; 2 t</dd>
            </div>
          </dl>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/40 via-transparent to-primary/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl shadow-primary/10">
            <img
              src={heroImg}
              alt="Lyst, minimalistisk hjem efter rengøring af Moviren"
              width={1600}
              height={1200}
              className="aspect-[4/5] w-full object-cover md:aspect-[5/6]"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-black/55 p-4 text-white backdrop-blur-md">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Næste ledige tid</span>
                <span className="text-accent">I morgen 09:00</span>
              </div>
              <div className="mt-2 text-xs text-white/70">Privat rengøring · 75 m² · fra 599 kr</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}