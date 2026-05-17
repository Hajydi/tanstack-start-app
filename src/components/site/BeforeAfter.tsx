import img from "@/assets/before-after.jpg";

export function BeforeAfter() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Før / efter</p>
          <h2 className="mt-3 font-display text-4xl text-ink md:text-5xl">Forskellen taler for sig selv.</h2>
        </div>
        <figure className="relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl shadow-primary/10">
          <img src={img} alt="Før og efter rengøring fra Moviren" className="size-full object-cover" loading="lazy" />
          <span className="absolute left-4 top-4 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur">FØR</span>
          <span className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">EFTER</span>
          <div className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/80 shadow-lg" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink shadow-xl ring-1 ring-black/5">↔</div>
        </figure>
      </div>
    </section>
  );
}
