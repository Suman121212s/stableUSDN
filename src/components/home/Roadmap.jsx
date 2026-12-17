import { milestones } from "@/lib/siteData";

const DOT = {
  done: "bg-primary",
  active: "bg-primary pulse-dot",
  next: "bg-border",
};

export default function Roadmap() {
  return (
    <section className="border-b border-border bg-muted/40">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
              Launch plan
            </p>
            <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight tracking-tight sm:text-4xl">
              Three done, three to go.
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
            We publish each milestone as it closes. No dates move quietly — if the plan changes, the
            plan changes here.
          </p>
        </div>

        <ol className="mt-14 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {milestones.map((m) => (
            <li key={m.title} className="bg-background p-7 lg:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  {m.period}
                </span>
                <span className={`h-2 w-2 rounded-full ${DOT[m.state]}`} />
              </div>
              <h3 className="mt-5 font-display text-[17px] leading-snug tracking-tight">
                {m.title}
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{m.body}</p>
              <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.24em] text-primary/80">
                {m.state === "done" ? "Complete" : m.state === "active" ? "In progress" : "Planned"}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}