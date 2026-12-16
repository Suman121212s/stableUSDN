import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import { faqs } from "@/lib/siteData";

export const Route = createFileRoute("/_site/faq")({
  head: () => ({
    meta: [
      { title: "Frequently asked questions — USDN" },
      {
        name: "description",
        content:
          "Answers on USDN's launch timeline, reserve backing, redemption rights, supported networks and jurisdictional availability.",
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="The questions a counterparty asks first."
        intro="If something is missing here, the issuance desk will answer it directly — and if the answer matters to more than one party, it gets added to this page."
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              <div className="border-t border-border">
                {faqs.map((item) => (
                  <details key={item.q} className="group border-b border-border">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                      <span className="font-display text-[17px] leading-snug tracking-tight lg:text-[19px]">
                        {item.q}
                      </span>
                      <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180" />
                    </summary>
                    <p className="max-w-2xl pb-6 pr-10 text-[15px] leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-border bg-card p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-primary">
                  Still unresolved
                </p>
                <p className="mt-4 font-display text-xl leading-snug tracking-tight">
                  Ask the issuance desk.
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                  Reserve composition, redemption mechanics, listing terms or diligence packs — one
                  form, routed to the right person.
                </p>
                <Link
                  to="/contact"
                  className="bevel mt-6 inline-flex w-full items-center justify-center bg-primary px-5 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-85"
                >
                  Contact
                </Link>
              </div>
              <div className="mt-6 border border-border p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-muted-foreground">
                  Read next
                </p>
                <ul className="mt-4 space-y-3 text-[15px]">
                  <li>
                    <Link to="/transparency" className="text-foreground/80 transition-colors hover:text-primary">
                      Reserve policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/usdn" className="text-foreground/80 transition-colors hover:text-primary">
                      Token specification
                    </Link>
                  </li>
                  <li>
                    <Link to="/legal" className="text-foreground/80 transition-colors hover:text-primary">
                      Risk disclosures
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}