import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/site/ThemeToggle";

const NAV = [
  { label: "About", to: "/about" },
  { label: "USDN", to: "/usdn" },
  { label: "Transparency", to: "/transparency" },
  { label: "Ecosystem", to: "/ecosystem" },
  { label: "News", to: "/news" },
  { label: "FAQ", to: "/faq" },
];

function TickerStrip() {
  const items = [
    ["Stage", "Pre-launch"],
    ["Target launch", "Q2 2027"],
    ["Backing", "1:1 cash & T-bills"],
    ["Attestation", "Monthly"],
  ];
  return (
    <div className="hidden border-b border-border bg-muted/40 md:block">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-8 px-6 py-2 lg:px-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          NIS Tech · Issuance status
        </span>
        <div aria-live="polite" className="flex items-center gap-7">
          {items.map(([label, value]) => (
            <span key={label} className="flex items-baseline gap-2 font-mono text-[11px]">
              <span className="uppercase tracking-[0.16em] text-muted-foreground">{label}</span>
              <span className="text-foreground">{value}</span>
            </span>
          ))}
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-primary">
            <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-primary" />
            1 USDN = $1.00
          </span>
        </div>
      </div>
    </div>
  );
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
      <TickerStrip />
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 lg:px-10">
        <Link to="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="relative grid h-9 w-9 place-items-center border border-primary/40 bg-primary/10 font-display text-sm font-bold text-primary">
            N
            <span className="absolute inset-0 border border-primary/20 transition-transform duration-500 group-hover:rotate-45" />
          </span>
          <span className="leading-none">
            <span className="block font-display text-[15px] font-bold tracking-tight">USDN</span>
            <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
              NIS Tech
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              activeProps={{ className: "text-primary" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Link
            to="/contact"
            className="bevel border border-border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            Contact
          </Link>
          <Link
            to="/login"
            className="bevel border border-primary/40 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-primary transition-colors hover:bg-primary/10"
          >
            Sign in
          </Link>
          <Link
            to="/contact"
            className="bevel bg-primary px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-opacity hover:opacity-85"
          >
            Mint USDN
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center border border-border text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full z-40 max-h-[85vh] overflow-y-auto border-t border-border bg-background px-6 pb-16 pt-8 lg:hidden">
          <nav className="flex flex-col">
            {[...NAV, { label: "Contact", to: "/contact" }, { label: "Legal", to: "/legal" }].map((item, i) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between border-b border-border py-5 font-display text-2xl tracking-tight transition-colors hover:text-primary"
              >
                {item.label}
                <span className="font-mono text-[10px] text-muted-foreground">0{i + 1}</span>
              </Link>
            ))}
          </nav>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="border border-primary/40 px-5 py-4 text-center font-mono text-xs uppercase tracking-[0.2em] text-primary"
            >
              Sign in
            </Link>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="bg-primary px-5 py-4 text-center font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground"
            >
              Mint USDN
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}