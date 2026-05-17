## Moviren — premium rengøringsbrand

Vi bygger sitet i 4 faser. Hver fase leverer noget brugbart, så du kan se fremdrift og give feedback undervejs.

### Fase 1 — Brand, design system & landing page
- Design tokens i `src/styles.css`: sort/hvid base, dyb skovgrøn (`#0B3B2E`) som primær, lime accent (`#C6F26B`), generøs whitespace, runde hjørner, premium typografi (Inter + Instrument Serif til display).
- Genereret **Moviren-logo**: minimalistisk monogram der fletter M + V med en subtil flow-linje — egnet som app-ikon.
- Sektioner på forsiden:
  1. Sticky nav + sticky "Book nu"-knap (mobil)
  2. Hero med headline, undertekst, dobbelt CTA
  3. Services (6 kort)
  4. Live prisberegner (interaktiv slider for m² + service)
  5. Pricing cards
  6. Trust-sektion (4 søjler)
  7. Reviews (premium kundecitater)
  8. Før/efter slider
  9. FAQ (accordion)
  10. Footer m. kontaktformular
- Fuldt mobiloptimeret, app-lignende følelse.

### Fase 2 — Lovable Cloud + booking-flow
- Aktiver Lovable Cloud (database, auth, storage).
- Tabeller: `services`, `bookings`, `customers`, `reviews`, `invoices`, `user_roles`.
- RLS-politikker: kunder ser kun egne bookinger; admin ser alt.
- Booking-flow på `/book`: vælg service → dato/tid → m² → ekstra services → pris beregnes live → kontaktinfo → bekræft.
- Bookinger gemmes i Cloud, kvitteringsside.

### Fase 3 — Admin panel & betaling
- Admin-login (rolle `admin` i `user_roles`).
- `/admin`: dashboard med omsætning, bookingliste, kalendervisning, ændre tider, markér som færdig, generér faktura (PDF).
- Online betaling via Lovable Payments (Stripe). Tjekker eligibility først.

### Fase 4 — Notifikationer & chat
- Automatisk bekræftelse via email (Lovable Email / Resend) ved booking.
- SMS-bekræftelse via Twilio-connector.
- Chat-support widget (simpel intern chat eller Crisp/Tawk embed — vi vælger sammen).

### Tekniske noter
- Stack: TanStack Start + Tailwind v4 + shadcn — alt på samme app, ingen edge functions.
- Betaling, SMS og email kræver eksterne konti/secrets — vi tilføjer dem når vi når Fase 3-4.

---

**Vil du have, at jeg starter med Fase 1 nu?** (logo + komplet forside i premium-stil). Når du er tilfreds med looket, går vi videre til Cloud + booking.
