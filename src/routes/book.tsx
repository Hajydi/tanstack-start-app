import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/book")({
  head: () => ({
    meta: [
      { title: "Book rengøring — Moviren" },
      { name: "description", content: "Book professionel rengøring online på under 30 sekunder. Fast pris, fleksible tider." },
      { property: "og:title", content: "Book rengøring — Moviren" },
      { property: "og:description", content: "Online booking af rengøring. Fast pris og tilfredshedsgaranti." },
    ],
  }),
  component: BookPage,
});

type Service = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  base_price: number;
  price_per_m2: number;
};

const EXTRAS = [
  { id: "vinduer", label: "Vinduespudsning", price: 199 },
  { id: "ovn", label: "Ovn indvendigt", price: 149 },
  { id: "koeleskab", label: "Køleskab indvendigt", price: 129 },
  { id: "stryg", label: "Strygning (1 time)", price: 249 },
];

function BookPage() {
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const [serviceId, setServiceId] = useState<string>("");
  const [sqm, setSqm] = useState(75);
  const [extras, setExtras] = useState<string[]>([]);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("09:00");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [postal, setPostal] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    supabase
      .from("services")
      .select("id, slug, title, description, base_price, price_per_m2")
      .eq("active", true)
      .order("sort_order")
      .then(({ data }) => {
        if (data) {
          setServices(data);
          if (!serviceId && data[0]) setServiceId(data[0].id);
        }
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user?.email) setEmail((e) => e || data.user!.email!);
    });
  }, []);

  const selected = services.find((s) => s.id === serviceId);

  const price = useMemo(() => {
    if (!selected) return 0;
    const extrasSum = extras.reduce((s, id) => s + (EXTRAS.find((e) => e.id === id)?.price ?? 0), 0);
    return Math.round(selected.base_price + selected.price_per_m2 * sqm + extrasSum);
  }, [selected, sqm, extras]);

  const canNext1 = !!selected && sqm > 0;
  const canNext2 = !!date && !!time;
  const canSubmit = fullName && email && phone && address;

  async function submit() {
    if (!selected) return;
    setSubmitting(true);
    const { data: userData } = await supabase.auth.getUser();
    const { error } = await supabase.from("bookings").insert({
      user_id: userData.user?.id ?? null,
      service_id: selected.id,
      service_slug: selected.slug,
      full_name: fullName,
      email,
      phone,
      address,
      postal_code: postal || null,
      city: city || null,
      square_meters: sqm,
      extras: extras,
      scheduled_date: date,
      scheduled_time: time,
      notes: notes || null,
      estimated_price: price,
    });
    setSubmitting(false);
    if (error) {
      toast.error("Kunne ikke oprette booking. Prøv igen.");
      return;
    }
    toast.success("Booking modtaget! Vi sender bekræftelse på mail.");
    setTimeout(() => navigate({ to: "/" }), 1200);
  }

  return (
    <div className="min-h-screen bg-background text-ink">
      <Nav />
      <main className="container-page py-12 md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Online booking</p>
          <h1 className="mt-3 font-display text-4xl md:text-6xl">Book din rengøring</h1>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Tre korte trin. Fast pris. Bekræftelse direkte i din indbakke.
          </p>

          <div className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex flex-1 items-center gap-2">
                <span
                  className={`flex size-7 items-center justify-center rounded-full border text-[11px] font-medium ${
                    step >= n ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background"
                  }`}
                >
                  {n}
                </span>
                <span className={step === n ? "text-ink" : ""}>
                  {n === 1 ? "Service" : n === 2 ? "Tidspunkt" : "Kontakt"}
                </span>
                {n < 3 && <div className="h-px flex-1 bg-border" />}
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-xl shadow-primary/5 md:p-10">
            {step === 1 && (
              <div className="space-y-8">
                <div>
                  <label className="text-sm font-medium">Vælg service</label>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {services.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setServiceId(s.id)}
                        className={`rounded-2xl border p-4 text-left transition-all ${
                          serviceId === s.id
                            ? "border-primary bg-primary/5"
                            : "border-border hover:border-primary/40"
                        }`}
                      >
                        <div className="font-medium text-ink">{s.title}</div>
                        <div className="mt-1 text-xs text-muted-foreground">
                          Fra {s.base_price.toLocaleString("da-DK")} kr + {s.price_per_m2} kr/m²
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Størrelse</label>
                    <span className="text-sm tabular-nums text-muted-foreground">{sqm} m²</span>
                  </div>
                  <input
                    type="range" min={20} max={400} step={5}
                    value={sqm}
                    onChange={(e) => setSqm(Number(e.target.value))}
                    className="mt-3 w-full accent-primary"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium">Tilkøb</label>
                  <div className="mt-3 flex flex-wrap gap-2">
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
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium">Dato</label>
                    <input
                      type="date"
                      value={date}
                      min={new Date().toISOString().slice(0, 10)}
                      onChange={(e) => setDate(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Tidspunkt</label>
                    <select
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                    >
                      {["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00"].map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium">Bemærkninger (valgfrit)</label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={4}
                    placeholder="Kæledyr, særlige ønsker, adgang…"
                    className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Fulde navn" value={fullName} onChange={setFullName} />
                  <Field label="Telefon" value={phone} onChange={setPhone} type="tel" />
                </div>
                <Field label="Email" value={email} onChange={setEmail} type="email" />
                <Field label="Adresse" value={address} onChange={setAddress} />
                <div className="grid gap-4 sm:grid-cols-[160px_1fr]">
                  <Field label="Postnr." value={postal} onChange={setPostal} />
                  <Field label="By" value={city} onChange={setCity} />
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-col-reverse items-stretch gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Estimeret pris</div>
                <div className="font-display text-3xl tabular-nums">
                  {price.toLocaleString("da-DK")} <span className="text-base text-muted-foreground">kr</span>
                </div>
              </div>
              <div className="flex gap-2">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="rounded-full border border-border px-5 py-3 text-sm hover:bg-muted"
                  >
                    Tilbage
                  </button>
                )}
                {step < 3 ? (
                  <button
                    type="button"
                    disabled={step === 1 ? !canNext1 : !canNext2}
                    onClick={() => setStep(step + 1)}
                    className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground disabled:opacity-50"
                  >
                    Videre
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!canSubmit || submitting}
                    onClick={submit}
                    className="rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground disabled:opacity-50"
                  >
                    {submitting ? "Sender…" : "Bekræft booking"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}

function Field({
  label, value, onChange, type = "text",
}: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
      />
    </div>
  );
}