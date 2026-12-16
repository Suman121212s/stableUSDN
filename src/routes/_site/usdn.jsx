import { createFileRoute, Link } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { chains, specs, useCases } from "@/lib/siteData";

export const Route = createFileRoute("/_site/usdn")({
  head: () => ({
    meta: [
      { title: "USDN token specification — NIS Tech" },
      {
        name: "description",
        content:
          "USDN specifications: 1:1 USD peg, reserve-backed issuance, ERC-20 / TRC-20 / SPL deployments, mint and redemption terms, and how issuance works.",
      },
    ],
  }),
  component: UsdnPage,
});

const FLOW = [
  {
    step: "01",
    title: "Verify once",
    body: "Entity documentation, beneficial ownership and source-of-funds review. Onboarding is handled by the issuance desk, not a self-serve form.",
  },
  {
    step: "02",
    title: "Fund the issuance account",
    body: "Send USD by wire to a named account held for the reserve basket. Every mint is funded before a token is created — never after.",
  },
  {
    step: "03",
    title: "Receive USDN",
    body: "Tokens are issued to your nominated address on the network you select, at 1:1 with the dollar received, with no mint fee.",
  },
  {
    step: "04",
    title: "Redeem at par",
    body: "Return USDN to the issuer and receive USD to a named bank account, T+0 on receipt, for a 0.10% fee with a $1,000 minimum.",
  },
];

function UsdnPage() {
  return (
    <>
      <PageHero
        eyebrow="The token"
        title="USDN, specified."
        intro="A dollar-denominated token issued at 1:1 against a fully reserved basket, redeemable with the issuer and attested monthly. Everything a venue needs to diligence it, on one page."
        meta={["Ticker USDN", "6 decimals", "Native on 7 networks"]}
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
                Specification
              </p>
              <h2 className="mt-6 font-display text-3xl leading-tight tracking-tight sm:text-4xl">
                The numbers, before the narrative.
              </h2>
              <p className="mt-5 text-[17px] leading-relaxed text-muted-foreground">
                Terms below are fixed by the reserve and redemption policy. Any change is published
                here with the date it takes effect.
              </p>
            </div>

            <div className="lg:col-span-7">
              <dl className="grid gap-px border border-border bg-border sm:grid-cols-2">
                {specs.map((s) => (
                  <div key={s.k} className="bg-background px-6 py-5">
                    <dt className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
                      {s.k}
                    </dt>
                    <dd className="mt-2 font-mono text-[15px] tracking-tight text-foreground">
                      {s.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-black/30">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
            Issuance & redemption
          </p>
          <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight tracking-tight sm:text-4xl">
            How a dollar becomes a token.
          </h2>
          <ol className="mt-14 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {FLOW.map((item) => (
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

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="max-w-2xl font-display text-3xl leading-tight tracking-tight sm:text-4xl">
              Networks and deployment order.
            </h2>
            <p className="max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              Four networks at launch, three to follow. Each is a native issuance — no bridges, no
              wrapped representations.
            </p>
          </div>
          <div className="mt-12 overflow-x-auto border border-border">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-card">
                  {["Network", "Standard", "Timing"].map((h) => (
                    <th
                      key={h}
                      className="px-6 py-4 font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {chains.map((c) => (
                  <tr key={c.name} className="border-b border-border last:border-0">
                    <td className="px-6 py-4 font-display text-[15px] tracking-tight">{c.name}</td>
                    <td className="px-6 py-4 font-mono text-[12px] text-muted-foreground">
                      {c.token}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={
                          c.when === "Launch"
                            ? "border border-primary/40 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-primary"
                            : "border border-border px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground"
                        }
                      >
                        {c.when}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-black/30">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
            Where it is used
          </p>
          <h2 className="mt-6 max-w-2xl font-display text-3xl leading-tight tracking-tight sm:text-4xl">
            Four jobs a dollar stablecoin has to do.
          </h2>
          <div className="mt-14 grid gap-px border border-border bg-border md:grid-cols-2">
            {useCases.map((u) => (
              <div key={u.title} className="bg-background p-7 lg:p-9">
                <h3 className="font-display text-xl tracking-tight">{u.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{u.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-border bg-card p-8 sm:flex-row sm:items-center lg:p-10">
            <p className="max-w-lg font-display text-xl leading-snug tracking-tight">
              Design partners can integrate against the production contracts before launch.
            </p>
            <Link
              to="/contact"
              className="bevel shrink-0 bg-primary px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-85"
            >
              Request access
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}