import { ShieldCheck, BadgeCheck, UserCheck, Sparkles } from "lucide-react";

const items = [
  { icon: BadgeCheck, title: "Verificerede medarbejdere", desc: "Alle gennemgår baggrundstjek og oplæring i Moviren-standarden." },
  { icon: ShieldCheck, title: "Fuldt forsikret service", desc: "Erhvervsansvars- og arbejdsskadeforsikring på op til 10 mio. kr." },
  { icon: UserCheck, title: "Fast kontaktperson", desc: "Du har altid samme personlige kontakt — ingen call-centre." },
  { icon: Sparkles, title: "Tilfredshedsgaranti", desc: "Er du ikke 100% tilfreds? Vi kommer tilbage uden beregning." },
];

export function Trust() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Tryghed</p>
          <h2 className="mt-3 font-display text-4xl text-ink md:text-5xl">Vi tager ansvar — fra første kontakt til sidste detalje.</h2>
          <p className="mt-4 text-muted-foreground">
            Moviren er bygget på princippet om, at rengøring skal være en lettelse — ikke en bekymring. Derfor står vi bag hver eneste opgave.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-border bg-card p-6">
              <div className="flex size-11 items-center justify-center rounded-xl bg-accent/30 text-primary">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-4 text-lg text-ink">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}