import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-page grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Moviren er et moderne rengøringsfirma med base i København. Vi gør rengøring nemt, fleksibelt og pålideligt.
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-ink">Services</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li><a href="#services" className="hover:text-ink">Privat</a></li>
            <li><a href="#services" className="hover:text-ink">Erhverv</a></li>
            <li><a href="#services" className="hover:text-ink">Flytterengøring</a></li>
            <li><a href="#services" className="hover:text-ink">Airbnb</a></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-ink">Kontakt</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>hej@moviren.dk</li>
            <li>+45 70 70 70 70</li>
            <li>Vesterbrogade 1, 1620 København</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Moviren ApS · CVR 12345678</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-ink">Handelsbetingelser</a>
            <a href="#" className="hover:text-ink">Privatlivspolitik</a>
          </div>
        </div>
      </div>
    </footer>
  );
}