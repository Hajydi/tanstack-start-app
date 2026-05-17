import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Hvordan booker jeg?", a: "Brug prisberegneren eller knappen 'Book nu' — vælg service, dato og tidspunkt. Du modtager bekræftelse på mail og SMS med det samme." },
  { q: "Hvilke produkter bruger I?", a: "Vi bruger udelukkende svanemærkede og miljøcertificerede produkter. På anmodning kan vi benytte dine egne produkter." },
  { q: "Kan jeg ombooke eller aflyse?", a: "Ja — frem til 24 timer før aftalen kan du gratis ombooke eller aflyse direkte fra din profil." },
  { q: "Hvordan beregnes prisen?", a: "Prisen er baseret på service, antal m² og eventuelle tilkøb. Du ser altid den endelige pris før du bekræfter." },
  { q: "Er Moviren forsikret?", a: "Ja. Vi har fuld erhvervsansvars- og arbejdsskadeforsikring på op til 10 mio. kr." },
  { q: "Hvad er tilfredshedsgarantien?", a: "Er du ikke 100 % tilfreds, kommer vi tilbage og udbedrer det inden for 48 timer — uden beregning." },
];

export function Faq() {
  return (
    <section id="faq" className="py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">FAQ</p>
          <h2 className="mt-3 font-display text-4xl text-ink md:text-5xl">Det vi oftest bliver spurgt om.</h2>
          <p className="mt-4 text-muted-foreground">Finder du ikke svar? Skriv til os — vi svarer typisk inden for 2 timer.</p>
          <a href="/book" className="mt-6 inline-flex rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium text-ink hover:bg-secondary">
            Kontakt support
          </a>
        </div>
        <Accordion type="single" collapsible className="space-y-2">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="rounded-2xl border border-border bg-card px-5">
              <AccordionTrigger className="text-left text-base text-ink hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}