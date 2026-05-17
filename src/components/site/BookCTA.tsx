import { Link } from "@tanstack/react-router";

export function BookCTA() {
  return (
    <section id="book" className="py-20 md:py-28">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary p-10 text-primary-foreground md:p-16">
          <div className="absolute -right-24 -top-24 size-80 rounded-full bg-accent/40 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 size-80 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-primary-foreground/70">Book</p>
              <h2 className="mt-3 font-display text-4xl text-primary-foreground md:text-6xl">
                Klar til en renere hverdag?
              </h2>
              <p className="mt-5 max-w-xl text-primary-foreground/80">
                Book på under 30 sekunder. Næste ledige tid er allerede i morgen. Vi tager os af resten.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                to="/book"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground transition-transform hover:scale-[1.02]"
              >
                Start booking
              </Link>
              <a
                href="mailto:hej@moviren.dk"
                className="inline-flex items-center justify-center rounded-full border border-primary-foreground/25 px-6 py-3.5 text-sm font-medium text-primary-foreground hover:bg-primary-foreground/10"
              >
                Få personligt tilbud
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}