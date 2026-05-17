import { Link } from "@tanstack/react-router";

export function StickyBook() {
  return (
    <Link
      to="/book"
      className="fixed bottom-5 left-1/2 z-40 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground shadow-2xl shadow-primary/30 transition-transform hover:scale-[1.03] md:hidden"
    >
      <span className="size-2 animate-pulse rounded-full bg-accent" />
      Book rengøring
    </Link>
  );
}