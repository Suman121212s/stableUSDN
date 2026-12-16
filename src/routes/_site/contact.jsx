import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import ContactForm from "@/components/site/ContactForm";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({
    meta: [
      { title: "Contact the NIS Tech issuance desk — USDN" },
      {
        name: "description",
        content:
          "Request USDN design-partner access, listing terms, diligence materials or market-maker arrangements. Every enquiry is answered by a named contact at NIS Tech.",
      },
    ],
  }),
  component: ContactPage,
});

const ROUTES = [
  {
    title: "Exchanges & venues",
    body: "Listing terms, contract addresses, settlement and launch liquidity arrangements.",
  },
  {
    title: "Market makers",
    body: "Quoting arrangements, mint and redemption limits, and direct access to the issuance desk.",
  },
  {
    title: "Institutions & treasury",
    body: "Reserve policy walkthroughs, custody structure and diligence packs for risk committees.",
  },
];

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk to the issuance desk."
        intro="Design-partner access, listing terms, diligence materials or a straight question about the reserves — all of it starts here and reaches a named person at NIS Tech."
        meta={["Response within 2 business days", "Pre-launch"]}
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <aside className="lg:col-span-5">
              <div className="space-y-px border border-border bg-border">
                {ROUTES.map((route) => (
                  <div key={route.title} className="bg-background p-6">
                    <h2 className="font-display text-[17px] tracking-tight">{route.title}</h2>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                      {route.body}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 border border-border p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-primary">
                  Before you write
                </p>
                <ul className="mt-4 space-y-3 text-[14px] leading-relaxed text-muted-foreground">
                  <li>— The reserve policy is published in full on the Transparency page.</li>
                  <li>— Token terms and networks are on the USDN page.</li>
                  <li>— USDN is not yet available for retail purchase.</li>
                </ul>
              </div>

              <div className="mt-6 border border-border bg-card p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-muted-foreground">
                  Registered office
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-foreground/80">
                  NIS Tech Ltd.
                  <br />
                  Trinity Chambers, PO Box 4301
                  <br />
                  Road Town, Tortola VG1110
                  <br />
                  British Virgin Islands
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}