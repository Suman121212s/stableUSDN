import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { attestationCommitments, targetReserves } from "@/lib/siteData";

export const Route = createFileRoute("/_site/transparency")({
  head: () => ({
    meta: [
      { title: "Transparency & reserves — USDN" },
      {
        name: "description",
        content:
          "The USDN reserve policy, the target reserve basket, the monthly attestation commitment and exactly what will be published every month once USDN launches.",
      },
    ],
  }),
  component: TransparencyPage,
});

const PUBLISHED = [
  "Total reserves and circulating supply, measured at the same timestamp",
  "Composition by asset class, with maturity bands for Treasury holdings",
  "Custodian and account structure for every reserve asset",
  "The reserve ratio, calculated against circulating supply",
  "Any change to the reserve policy, dated and described",
];

const POLICY = [
  {
    title: "Eligible assets",
    body: "Cash and cash equivalents at systemically important banks, overnight reverse repo collateralised by U.S. government obligations, and U.S. Treasury bills with ninety days or less to maturity. Nothing else is permitted.",
  },
  {
    title: "Custody",
    body: "Reserve assets sit in segregated accounts in the name of NIS Tech for the benefit of USDN holders, with qualified custodians and banks that are not affiliated with the company.",
  },
  {
    title: "No encumbrance",
    body: "Reserve assets are not lent, staked, pledged, rehypothecated or used as collateral for any other obligation of NIS Tech or any affiliate.",
  },
  {
    title: "Issuance discipline",
    body: "A token is minted only after the corresponding dollar has settled into the reserve account, and burned only on redemption. Supply can never run ahead of reserves.",
  },
  {
    title: "Redemption right",
    body: "Verified holders may redeem USDN with NIS Tech at par, in USD, to a named bank account. Redemptions are processed on the day of receipt, subject to verification and sanctions screening.",
  },
  {
    title: "Change control",
    body: "The policy is amended only by a dated, published notice, and never in a way that reduces backing or redemption rights for tokens already in issuance.",
  },
];

function TransparencyPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparency"
        title="Read the terms. Then check the report against them."
        intro="A stablecoin should be diligenced like a counterparty, not like a product. This page holds the reserve policy, the attestation commitment and the reports themselves once issuance begins."
        meta={["Policy published Dec 2026", "Attestation monthly", "Reports public"]}
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="flex flex-col gap-4 border border-primary/30 bg-primary/5 p-7 sm:flex-row sm:items-center sm:justify-between lg:p-8">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-primary">
                Current status
              </p>
              <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-foreground">
                USDN is pre-launch, so there is no attestation to publish yet. The first monthly
                report will be published within thirty days of the first token being issued.
              </p>
            </div>
            <span className="shrink-0 border border-primary/40 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-primary">
              Pre-launch
            </span>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
                Reserve policy
              </p>
              <h2 className="mt-6 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                Six rules that do not move.
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">
                The policy was published in December 2026, before launch, so that counterparties
                could review the terms ahead of any commercial discussion.
              </p>
            </div>
            <div className="lg:col-span-7">
              <dl className="space-y-px border border-border bg-border">
                {POLICY.map((item, i) => (
                  <div key={item.title} className="bg-background px-6 py-6 lg:px-8">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] tracking-[0.2em] text-primary">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <dt className="font-display text-[17px] tracking-tight">{item.title}</dt>
                    </div>
                    <dd className="mt-2 pl-9 text-[14px] leading-relaxed text-muted-foreground">
                      {item.body}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-muted/40">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
                Target basket
              </p>
              <h2 className="mt-6 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                What the reserves will be made of.
              </h2>
              <div className="mt-10 space-y-px border border-border bg-border">
                {targetReserves.map((asset) => (
                  <div key={asset.name} className="bg-background px-6 py-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="font-display text-[17px] tracking-tight">{asset.name}</p>
                      <p className="font-mono text-[15px] text-primary">{asset.share.toFixed(1)}%</p>
                    </div>
                    <div className="mt-3 h-1.5 w-full bg-secondary">
                      <div className="h-full bg-primary/80" style={{ width: `${asset.share}%` }} />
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

            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
                Published monthly
              </p>
              <h2 className="mt-6 font-display text-3xl leading-tight tracking-tight">
                The same five lines, every month.
              </h2>
              <ul className="mt-8 space-y-4">
                {PUBLISHED.map((line) => (
                  <li key={line} className="flex gap-3 text-[15px] leading-relaxed text-muted-foreground">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-primary" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
            Attestation
          </p>
          <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight tracking-tight sm:text-4xl">
            The commitment, stated plainly.
          </h2>
          <div className="mt-14 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {attestationCommitments.map((c) => (
              <div key={c.k} className="bg-background p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
                  {c.k}
                </p>
                <p className="mt-2 font-display text-[17px] tracking-tight text-primary">{c.v}</p>
                <p className="mt-4 text-[13px] leading-relaxed text-muted-foreground">{c.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-border bg-card p-8 sm:flex-row sm:items-center lg:p-10">
            <p className="max-w-lg font-display text-xl leading-snug tracking-tight">
              Questions about the reserves? Ask the issuance desk directly.
            </p>
            <Link
              to="/contact"
              className="bevel shrink-0 border border-border px-6 py-3.5 font-mono text-[11px] uppercase tracking-[0.2em] transition-colors hover:border-primary/50 hover:text-primary"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}