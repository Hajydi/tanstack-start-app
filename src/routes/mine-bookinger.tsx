import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Logo } from "@/components/site/Logo";

export const Route = createFileRoute("/mine-bookinger")({
  head: () => ({ meta: [{ title: "Mine bookinger — Moviren" }] }),
  component: MyBookings,
});

type Booking = {
  id: string;
  service_slug: string;
  scheduled_date: string | null;
  scheduled_time: string | null;
  address: string;
  status: string;
  estimated_price: number;
  created_at: string;
};

const STATUS_LABEL: Record<string, string> = {
  pending: "Afventer",
  confirmed: "Bekræftet",
  in_progress: "I gang",
  completed: "Afsluttet",
  cancelled: "Annulleret",
};

function MyBookings() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    const load = async () => {
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        navigate({ to: "/auth" });
        return;
      }
      setEmail(sess.session.user.email ?? "");
      const { data } = await supabase
        .from("bookings")
        .select("id, service_slug, scheduled_date, scheduled_time, address, status, estimated_price, created_at")
        .order("created_at", { ascending: false });
      setBookings(data ?? []);
      setLoading(false);
    };
    load();
  }, [navigate]);

  async function logout() {
    await supabase.auth.signOut();
    navigate({ to: "/" });
  }

  return (
    <div className="min-h-screen bg-background text-ink">
      <header className="container-page flex h-16 items-center justify-between">
        <Link to="/"><Logo /></Link>
        <div className="flex items-center gap-3 text-sm">
          <span className="hidden text-muted-foreground sm:inline">{email}</span>
          <button onClick={logout} className="rounded-full border border-border px-4 py-2 hover:bg-muted">
            Log ud
          </button>
        </div>
      </header>
      <main className="container-page py-10">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-muted-foreground">Dashboard</p>
              <h1 className="mt-3 font-display text-4xl md:text-5xl">Mine bookinger</h1>
            </div>
            <Link to="/book" className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground">
              Ny booking
            </Link>
          </div>

          <div className="mt-8 space-y-3">
            {loading && <p className="text-sm text-muted-foreground">Indlæser…</p>}
            {!loading && bookings.length === 0 && (
              <div className="rounded-2xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
                Du har ingen bookinger endnu.
              </div>
            )}
            {bookings.map((b) => (
              <div key={b.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-5 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium capitalize">{b.service_slug}</span>
                    <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                      {STATUS_LABEL[b.status] ?? b.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {b.scheduled_date} {b.scheduled_time?.slice(0, 5)} · {b.address}
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-display text-2xl tabular-nums">{b.estimated_price.toLocaleString("da-DK")} kr</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}