import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { statusFacts } from "@/lib/siteData";

const HERO_IMAGE =
  "https://media.base44.com/images/public/6b214ed9ef86c89741c01761/0d47bf51cd7312b664c380c438ee14da_generated_d26dde3f.png";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="ledger-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-32 -top-48 h-[520px] w-[520px] rounded-full bg-primary/10 blur-[130px]" />

      <div className="relative mx-auto max-w-[1400px] px-6 pb-14 pt-14 lg:px-10 lg:pb-20 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 border border-primary/30 bg-primary/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-primary">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-primary" />
              Pre-launch · Targeting Q2 2027
            </span>

            <h1 className="mt-8 font-display text-[19vw] font-bold leading-[0.82] tracking-tighter sm:text-[15vw] lg:text-[10.5rem]">
              USDN<span className="text-primary">—</span>
            </h1>

            <p className="mt-6 max-w-xl font-display text-2xl leading-snug tracking-tight text-foreground sm:text-[28px]">
              The dollar your order book can rely on.
            </p>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
              A fully reserved dollar stablecoin built for venues and market makers: one-to-one cash
              and Treasury backing, native issuance on seven chains, monthly attestation and direct
              redemption with the issuer.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/contact"
                className="bevel group inline-flex items-center justify-center gap-2 bg-primary px-7 py-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                Request listing access
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/transparency"
                className="bevel inline-flex items-center justify-center border border-border px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                Read the reserve policy
              </Link>
            </div>

            <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
              Design partners onboarding now · No mint fee · Settlement T+0
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div className="relative overflow-hidden border border-border bg-card">
                <Image
                  src={HERO_IMAGE}
                  alt="Macro rendering of the USDN reserve vault mechanism"
                  className="h-[300px] w-full object-cover sm:h-[380px] lg:h-[440px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="scan-line absolute inset-x-0 top-1/3 h-px opacity-60" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-muted-foreground">
                      Reference rate
                    </p>
                    <p className="mt-1 font-mono text-2xl tracking-tight text-foreground">
                      1 USDN = $1.00
                    </p>
                  </div>
                  <span className="border border-primary/40 bg-black/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-primary">
                    Target peg
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-px border border-border bg-border lg:mt-16 lg:grid-cols-4">
          {statusFacts.map((fact) => (
            <div key={fact.label} className="bg-background px-5 py-5">
              <dt className="font-mono text-[9px] uppercase tracking-[0.26em] text-muted-foreground">
                {fact.label}
              </dt>
              <dd className="mt-2 font-display text-[17px] tracking-tight text-foreground">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}