import { chains } from "@/lib/siteData";

export default function Chains() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
              Networks
            </p>
            <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight tracking-tight sm:text-4xl">
              Native issuance, never bridged.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            Each deployment is issued and redeemed directly by NIS Tech, so a venue never carries
            bridge risk to hold a dollar leg.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-px border border-border bg-border md:grid-cols-3 lg:grid-cols-4">
          {chains.map((chain) => (
            <div key={chain.name} className="group bg-background p-6 transition-colors hover:bg-card">
              <div className="flex items-start justify-between">
                <p className="font-display text-[17px] tracking-tight">{chain.name}</p>
                <span
                  className={
                    chain.when === "Launch"
                      ? "border border-primary/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-primary"
                      : "border border-border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground"
                  }
                >
                  {chain.when}
                </span>
              </div>
              <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {chain.token}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}