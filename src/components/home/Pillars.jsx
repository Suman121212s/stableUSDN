import { pillars } from "@/lib/siteData";

export default function Pillars() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
              The four commitments
            </p>
            <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              Stability is a policy, not a promise.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            Each commitment below is written into the published reserve policy and tested by an
            independent accounting firm every month.
          </p>
        </div>

        <div className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2">
          {pillars.map((pillar) => (
            <div
              key={pillar.n}
              className="group relative bg-background p-7 transition-colors hover:bg-card lg:p-10"
            >
              <span className="font-mono text-[11px] tracking-[0.2em] text-primary">{pillar.n}</span>
              <h3 className="mt-5 font-display text-xl tracking-tight lg:text-[22px]">
                {pillar.title}
              </h3>
              <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted-foreground">
                {pillar.body}
              </p>
              <span className="absolute inset-x-0 bottom-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}