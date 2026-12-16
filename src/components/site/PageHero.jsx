export default function PageHero({ eyebrow, title, intro, meta }) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="ledger-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -top-40 left-1/3 h-[420px] w-[420px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
        {eyebrow && (
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">{eyebrow}</p>
        )}
        <h1 className="mt-6 max-w-4xl font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-[62px]">
          {title}
        </h1>
        {intro && (
          <p className="mt-7 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">{intro}</p>
        )}
        {meta && (
          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            {meta.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}