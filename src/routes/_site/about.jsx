import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { principles } from "@/lib/siteData";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About NIS Tech — the team behind USDN" },
      {
        name: "description",
        content:
          "NIS Tech builds USDN, a fully reserved dollar stablecoin for venues and market makers. Our principles, our operating model and how we intend to earn trust before launch.",
      },
    ],
  }),
  component: AboutPage,
});

const FACTS = [
  ["Founded", "2024"],
  ["Headquarters", "Road Town, BVI"],
  ["Engineering", "Zug, Switzerland"],
  ["Focus", "Issuance & settlement"],
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="An issuer, not a trading desk."
        intro="NIS Tech exists to do one thing properly: turn a dollar into a token and back again, at par, on terms a counterparty can verify. USDN is the whole product."
        meta={["Founded 2024", "British Virgin Islands", "Pre-launch"]}
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
                Why we are building this
              </p>
              <h2 className="mt-6 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                Stablecoins failed on paperwork, not on technology.
              </h2>
              <div className="mt-7 space-y-5 text-[17px] leading-relaxed text-muted-foreground">
                <p>
                  Moving a dollar on-chain takes seconds. Proving that the dollar is actually there
                  has taken years, and the market has learned to price that doubt into every
                  stablecoin it holds. Reserves reported quarterly. Attestations that cover a moment
                  rather than a period. Redemption terms buried in an appendix.
                </p>
                <p>
                  NIS Tech was founded on a narrower thesis: if the reserve policy, the custody
                  arrangements and the redemption right are published before the token exists, the
                  market does not have to trust the issuer — it can read the terms and check the
                  monthly report against them.
                </p>
                <p>
                  That is why USDN is launching with a published policy, engaged custodians and an
                  appointed attestation firm, and why the first monthly report will be published
                  within thirty days of the first token being minted.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <dl className="grid grid-cols-2 gap-px border border-border bg-border">
                {FACTS.map(([label, value]) => (
                  <div key={label} className="bg-background p-6">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
                      {label}
                    </dt>
                    <dd className="mt-2 font-display text-[17px] tracking-tight">{value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 border border-border bg-card p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-primary">
                  What we do not do
                </p>
                <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-muted-foreground">
                  <li>— No lending, staking or rehypothecation of reserve assets.</li>
                  <li>— No proprietary trading against the peg.</li>
                  <li>— No yield token used to subsidise adoption.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-muted/40">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
            How we operate
          </p>
          <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight tracking-tight sm:text-4xl">
            Three principles, in order of priority.
          </h2>
          <div className="mt-14 grid gap-px border border-border bg-border lg:grid-cols-3">
            {principles.map((p, i) => (
              <div key={p.title} className="bg-background p-8">
                <span className="font-mono text-[11px] tracking-[0.2em] text-primary">
                  0{i + 1}
                </span>
                <h3 className="mt-5 font-display text-xl tracking-tight">{p.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-border bg-card p-8 sm:flex-row sm:items-center lg:p-10">
            <div>
              <p className="font-display text-xl tracking-tight">Read the reserve policy first.</p>
              <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
                It is the document every other claim on this site is measured against.
              </p>
            </div>
            <Link
              to="/transparency"
              className="bevel shrink-0 bg-primary px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-85"
            >
              Transparency
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}