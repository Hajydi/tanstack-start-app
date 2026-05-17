import logo from "@/assets/moviren-logo.png";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="/" className={`flex items-center gap-2 ${className}`} aria-label="Moviren – forside">
      <img src={logo} alt="" width={32} height={32} className="h-8 w-8" />
      <span className="text-xl font-semibold tracking-tight text-ink">Moviren</span>
    </a>
  );
}