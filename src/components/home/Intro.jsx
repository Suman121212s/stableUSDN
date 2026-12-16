import { Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";

const STACK_IMAGE =
  "https://media.base44.com/images/public/6b214ed9ef86c89741c01761/1c98095d749047a50b41c0135c34a3c5_generated_e19670cc.png";

const FACTS = [
  ["Mint fee", "0.00%"],
  ["Redemption fee", "0.10%"],
  ["Settlement", "T+0"],
];

export default function Intro() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
              What USDN is
            </p>
            <h2 className="mt-6 font-display text-3xl leading-tight tracking-tight sm:text-4xl lg:text-[44px]">
              A dollar on-chain, with a balance sheet you can read.
            </h2>
            <div className="mt-7 space-y-5 text-[17px] leading-relaxed text-muted-foreground">
              <p>
                USDN is issued by NIS Tech against a reserve basket of cash, overnight reverse repo
                and short-dated U.S. Treasury bills. One token, one dollar, held in segregated
                accounts with qualified custodians.
              </p>
              <p>
                For a venue, that means a settlement asset that does not need a credit opinion of
                its issuer: the reserve policy is published, the basket is attested monthly, and
                redemption is a contractual right rather than a market.
              </p>
            </div>

            <dl className="mt-9 grid grid-cols-3 gap-px border border-border bg-border">
              {FACTS.map(([label, value]) => (
                <div key={label} className="bg-background px-4 py-4">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="mt-1.5 font-mono text-lg tracking-tight">{value}</dd>
                </div>
              ))}
            </dl>

            <Link
              to="/usdn"
              className="mt-9 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-primary transition-opacity hover:opacity-75"
            >
              Full token specification →
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-border bg-card">
              <Image
                src={STACK_IMAGE}
                alt="Layered glass blocks representing the USDN reserve ledger"
                className="h-[320px] w-full object-cover sm:h-[420px]"
              />
              <div className="absolute inset-x-0 bottom-0 border-t border-border bg-black/70 px-5 py-4 backdrop-blur">
                <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-muted-foreground">
                  Reserve model
                </p>
                <p className="mt-1.5 text-sm text-foreground">
                  100% cash &amp; short-dated Treasuries · no lending, no rehypothecation
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}