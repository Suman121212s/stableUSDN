import { Link } from "@tanstack/react-router";
import { targetReserves } from "@/lib/siteData";

export default function ReservePreview() {
  return (
    <section className="border-b border-border bg-muted/40">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
              Target reserve basket
            </p>
            <h2 className="mt-6 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
              What will sit behind every dollar.
            </h2>
            <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">
              The allocation is fixed by policy and reported monthly, asset class by asset class,
              with custodian and maturity disclosed. Nothing in the basket is lent out or pledged.
            </p>
            <Link
              to="/transparency"
              className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary transition-opacity hover:opacity-75"
            >
              How it will be attested →
            </Link>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-px border border-border bg-border">
              {targetReserves.map((asset) => (
                <div key={asset.name} className="bg-background px-6 py-6 lg:px-8">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-display text-[17px] tracking-tight">{asset.name}</p>
                    <p className="font-mono text-[15px] text-primary">{asset.share.toFixed(1)}%</p>
                  </div>
                  <div className="mt-3 h-1.5 w-full bg-secondary">
                    <div
                      className="h-full bg-primary/80"
                      style={{ width: `${asset.share}%` }}
                    />
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                    {asset.detail}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Target allocation · final composition disclosed at launch
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}