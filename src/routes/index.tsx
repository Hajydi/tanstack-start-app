import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Services } from "@/components/site/Services";
import { PriceCalculator } from "@/components/site/PriceCalculator";
import { Pricing } from "@/components/site/Pricing";
import { Trust } from "@/components/site/Trust";
import { Reviews } from "@/components/site/Reviews";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { Faq } from "@/components/site/Faq";
import { BookCTA } from "@/components/site/BookCTA";
import { Footer } from "@/components/site/Footer";
import { StickyBook } from "@/components/site/StickyBook";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        <Hero />
        <Services />
        <PriceCalculator />
        <Pricing />
        <Trust />
        <BeforeAfter />
        <Reviews />
        <Faq />
        <BookCTA />
      </main>
      <Footer />
      <StickyBook />
    </div>
  );
}
