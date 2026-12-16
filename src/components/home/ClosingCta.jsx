import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export default function ClosingCta() {
  return (
    <section className="relative overflow-hidden">
      <div className="ledger-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1400px] px-6 py-24 text-center lg:px-10 lg:py-32">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
          For exchanges, market makers and treasuries
        </p>
        <h2 className="mx-auto mt-7 max-w-3xl font-display text-3xl leading-[1.08] tracking-tight text-balance sm:text-4xl lg:text-[52px]">
          Bring USDN to your venue before the market does.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
          Design partners get the production contracts, settlement terms and a direct line to the
          issuance desk ahead of public launch.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/contact"
            className="bevel group inline-flex items-center gap-2 bg-primary px-8 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-85"
          >
            Apply for design-partner access
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <Link
            to="/faq"
            className="bevel inline-flex items-center border border-border px-8 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            Read the FAQ
          </Link>
        </div>
      </div>
    </section>
  );
}