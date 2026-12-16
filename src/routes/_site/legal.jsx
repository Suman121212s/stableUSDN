import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";

export const Route = createFileRoute("/_site/legal")({
  head: () => ({
    meta: [
      { title: "Legal & risk disclosures — USDN" },
      {
        name: "description",
        content:
          "Terms of use, privacy notice, reserve policy summary and risk disclosures for the USDN website operated by NIS Tech Ltd.",
      },
    ],
  }),
  component: LegalPage,
});

const SECTIONS = [
  {
    id: "terms",
    title: "Terms of use",
    body: [
      "This website is operated by NIS Tech Ltd. By accessing it you agree to these terms. The site is provided for information only and may be changed or withdrawn at any time without notice.",
      "Nothing on this site constitutes an offer to sell, a solicitation of an offer to buy, or a recommendation regarding USDN or any other digital asset, security or financial instrument. Any issuance, redemption or listing arrangement is governed exclusively by a separate written agreement with NIS Tech Ltd.",
    ],
  },
  {
    id: "reserves",
    title: "Reserve policy summary",
    body: [
      "USDN is designed to be fully reserved by cash and cash equivalents, overnight reverse repo collateralised by U.S. government obligations, and U.S. Treasury bills maturing within ninety days. Reserve assets are held in segregated accounts and are not lent, staked, pledged or rehypothecated.",
      "The target allocation shown on this site describes the intended composition of the reserve basket at launch. The actual composition will be disclosed in each monthly attestation, published on the Transparency page.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy notice",
    body: [
      "When you submit an enquiry through this site we collect the name, email address, organisation, enquiry category and message you provide, together with basic technical information needed to operate the service securely. We use it only to respond to your enquiry and to keep a record of the conversation.",
      "We do not sell personal data. Enquiries are retained for as long as needed to handle the request and to meet record-keeping obligations, and are accessible only to NIS Tech staff who need them. To request access to or deletion of your enquiry, contact the issuance desk through the contact page.",
    ],
  },
  {
    id: "risk",
    title: "Risk disclosure",
    body: [
      "Digital assets carry significant risk. Although USDN is designed to maintain a one-to-one value against the U.S. dollar, no stablecoin can guarantee that it will do so at all times. Risks include, without limitation: issuer and counterparty risk; the risk that reserve assets lose value or become inaccessible; banking and custody failure; smart-contract defects or exploits; network congestion or failure; regulatory action in any jurisdiction; and loss of private keys, which is irreversible.",
      "USDN is not a deposit, is not insured by any deposit-insurance scheme, and is not a claim on any bank. You should not hold USDN unless you understand these risks and can bear the loss of the full amount.",
    ],
  },
  {
    id: "availability",
    title: "Availability and restricted persons",
    body: [
      "USDN is not intended to be offered to, or used by, U.S. persons or persons located in jurisdictions where such an offering would be unlawful, including jurisdictions subject to comprehensive sanctions. Access to issuance and redemption is subject to identity verification, sanctions screening and the issuer's onboarding requirements.",
      "Information on this site may not be accurate, complete or current in every jurisdiction, and NIS Tech makes no representation that USDN is appropriate or available for use in any particular location.",
    ],
  },
  {
    id: "forward",
    title: "Forward-looking statements",
    body: [
      "Statements about launch timing, reserve composition, network deployments, attestation cadence and partner integrations describe current plans and intentions. They are not guarantees. Where a plan changes, the change will be published on this site with the date it takes effect.",
    ],
  },
];

function LegalPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms, disclosures and the fine print — in full."
        intro="The documents that govern this website and describe the risks of holding a digital dollar. Last updated 12 December 2026."
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <aside className="lg:col-span-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-muted-foreground">
                On this page
              </p>
              <ul className="mt-4 space-y-2.5">
                {SECTIONS.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:text-primary"
                    >
                      {String(i + 1).padStart(2, "0")} · {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="lg:col-span-9">
              <div className="space-y-12">
                {SECTIONS.map((section) => (
                  <article key={section.id} id={section.id} className="scroll-mt-32">
                    <h2 className="font-display text-2xl tracking-tight">{section.title}</h2>
                    <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                      {section.body.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-14 border border-border bg-card p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-primary">
                  Company details
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">
                  NIS Tech Ltd. · Registered in the British Virgin Islands, company no. 2084471 ·
                  Trinity Chambers, PO Box 4301, Road Town, Tortola VG1110, British Virgin Islands.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}