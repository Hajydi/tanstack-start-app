import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Logo } from "@/components/site/Logo";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Log ind — Moviren" },
      { name: "description", content: "Log ind eller opret konto hos Moviren." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/mine-bookinger" });
    });
  }, [navigate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { full_name: fullName },
          },
        });
        if (error) throw error;
        toast.success("Konto oprettet! Tjek din mail for bekræftelse.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate({ to: "/mine-bookinger" });
      }
    } catch (err: any) {
      toast.error(err.message ?? "Noget gik galt");
    } finally {
      setLoading(false);
    }
  }

  async function google() {
    const { lovable } = await import("@/integrations/lovable/index");
    const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin });
    if (r.error) toast.error("Google login fejlede");
  }

  return (
    <div className="min-h-screen bg-background text-ink">
      <header className="container-page flex h-16 items-center">
        <Link to="/"><Logo /></Link>
      </header>
      <main className="container-page py-12">
        <div className="mx-auto max-w-md rounded-3xl border border-border bg-card p-8 shadow-xl shadow-primary/5">
          <h1 className="font-display text-3xl">{mode === "signin" ? "Velkommen tilbage" : "Opret konto"}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {mode === "signin" ? "Log ind for at se dine bookinger." : "Få overblik over dine bookinger og fakturaer."}
          </p>

          <button
            type="button"
            onClick={google}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm font-medium hover:bg-muted"
          >
            Fortsæt med Google
          </button>
          <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
            <div className="h-px flex-1 bg-border" />eller<div className="h-px flex-1 bg-border" />
          </div>

          <form onSubmit={submit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="text-sm font-medium">Fulde navn</label>
                <input value={fullName} onChange={(e) => setFullName(e.target.value)} required
                  className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
              </div>
            )}
            <div>
              <label className="text-sm font-medium">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required
                className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <label className="text-sm font-medium">Adgangskode</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6}
                className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" />
            </div>
            <button type="submit" disabled={loading}
              className="w-full rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground disabled:opacity-50">
              {loading ? "Et øjeblik…" : mode === "signin" ? "Log ind" : "Opret konto"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {mode === "signin" ? "Ny hos Moviren?" : "Har du allerede en konto?"}{" "}
            <button onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="text-primary hover:underline">
              {mode === "signin" ? "Opret konto" : "Log ind"}
            </button>
          </p>
        </div>
      </main>
      <Toaster />
    </div>
  );
}