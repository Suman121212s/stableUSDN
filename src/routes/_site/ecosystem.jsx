import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { ecosystem } from "@/lib/siteData";

export const Route = createFileRoute("/_site/ecosystem")({
  head: () => ({
    meta: [
      { title: "For exchanges & market makers — USDN" },
      {
        name: "description",
        content:
          "Integrate USDN: listing terms, settlement, liquidity and the design-partner programme for exchanges, market makers and payment providers ahead of launch.",
      },
    ],
  }),
  component: EcosystemPage,
});

const INTEGRATION = [
  {
    step: "01",
    title: "Introduce your venue",
    body: "Tell us the networks you settle on, the pairs you would quote and the volume you expect. One call, no procurement theatre.",
  },
  {
    step: "02",
    title: "Diligence the issuer",
    body: "Reserve policy, custody structure, attestation scope and redemption terms — all published, all available before you sign anything.",
  },
  {
    step: "03",
    title: "Integrate the contracts",
    body: "Design partners receive the production contract addresses and issuance API access on the launch networks ahead of general availability.",
  },
  {
    step: "04",
    title: "Settle with the desk",
    body: "Direct mint and redemption with NIS Tech, T+0 on receipt, with a named contact at the issuance desk for the life of the relationship.",
  },
];

const BENEFITS = [
  {
    title: "A dollar leg without bridge risk",
    body: "Native issuance on the networks you already settle on means no wrapped assets, no bridge exposure and no third-party redemption queue.",
  },
  {
    title: "Terms you can show compliance",
    body: "A published reserve policy, monthly attestation and a written redemption right give your risk and compliance teams a document to review rather than a promise to accept.",
  },
  {
    title: "Liquidity support at launch",
    body: "Design partners work with NIS Tech on market-maker arrangements and launch incentives so the book is not empty on day one.",
  },
  {
    title: "Direct settlement",
    body: "Mint and redeem with the issuer itself, at par, with no intermediary in the flow and no dependence on a secondary market for redemptions.",
  },
];

const GROUPS = [
  { key: "exchanges", label: "Exchanges", note: "Target listing venues" },
  { key: "defi", label: "DeFi protocols", note: "Target integrations" },
  { key: "payments", label: "Payments & custody", note: "Target partners" },
];

function EcosystemPage() {
  return (
    <>
      <PageHero
        eyebrow="For exchanges & market makers"
        title="A settlement asset that survives diligence."
        intro="USDN is built for the venues that have to hold it: published reserve terms, monthly attestation, native issuance on the networks you settle on and direct redemption with the issuer."
        meta={["Design partners onboarding", "Mint fee 0.00%", "Settlement T+0"]}
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
                Integration
              </p>
              <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                Four steps to launch.
              </h2>
            </div>
            <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Most partners complete the commercial conversation in a week and integration before
              the public launch window.
            </p>
          </div>
          <ol className="mt-14 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {INTEGRATION.map((item) => (
              <li key={item.step} className="bg-background p-7">
                <span className="font-mono text-[11px] tracking-[0.2em] text-primary">
                  {item.step}
                </span>
                <h3 className="mt-5 font-display text-[17px] leading-snug tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-border bg-black/30">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
            Why venues choose USDN
          </p>
          <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight tracking-tight sm:text-4xl">
            Built for the balance sheet, not the brochure.
          </h2>
          <div className="mt-14 grid gap-px border border-border bg-border md:grid-cols-2">
            {BENEFITS.map((b) => (
              <div key={b.title} className="bg-background p-7 lg:p-9">
                <h3 className="font-display text-xl tracking-tight">{b.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
            Target ecosystem
          </p>
          <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight tracking-tight sm:text-4xl">
            Where USDN is being designed to plug in.
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            The venues below are targets for the launch and integration pipeline. Nothing on this
            page is a live integration or an announcement of a partnership — confirmed venues will be
            listed here as they go live.
          </p>

          <div className="mt-12 space-y-px border border-border bg-border">
            {GROUPS.map((group) => (
              <div key={group.key} className="bg-background p-7 lg:p-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-[17px] tracking-tight">{group.label}</h3>
                  <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                    {group.note}
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {ecosystem[group.key].map((name) => (
                    <span
                      key={name}
                      className="border border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-border bg-card p-8 sm:flex-row sm:items-center lg:p-10">
            <div>
              <p className="font-display text-xl tracking-tight">Want your venue on this list?</p>
              <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                Design-partner slots are limited and allocated before launch.
              </p>
            </div>
            <Link
              to="/contact"
              className="bevel shrink-0 bg-primary px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-85"
            >
              Apply now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}