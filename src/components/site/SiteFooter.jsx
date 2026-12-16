import { Link } from "@tanstack/react-router";

const COLUMNS = [
  {
    title: "Token",
    links: [
      { label: "What is USDN", to: "/usdn" },
      { label: "Transparency", to: "/transparency" },
      { label: "Ecosystem", to: "/ecosystem" },
      { label: "Networks", to: "/usdn" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About NIS Tech", to: "/about" },
      { label: "Newsroom", to: "/news" },
      { label: "Contact", to: "/contact" },
      { label: "FAQ", to: "/faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of service", to: "/legal" },
      { label: "Privacy policy", to: "/legal" },
      { label: "Reserve policy", to: "/legal" },
      { label: "Regulatory notices", to: "/legal" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-border bg-black/40">
      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center border border-primary/40 bg-primary/10 font-display text-sm font-bold text-primary">
                N
              </span>
              <div>
                <p className="font-display text-[15px] font-bold tracking-tight">USDN</p>
                <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">NIS Tech</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-muted-foreground">
              A dollar-denominated stablecoin, fully reserved by cash and short-dated U.S. Treasury
              bills, issued and redeemable by NIS Tech.
            </p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="pulse-dot mr-2 inline-block h-1.5 w-1.5 rounded-full bg-primary align-middle" />
              1 USDN = $1.00
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                {col.title}
              </p>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-[15px] text-foreground/80 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-border pt-8">
          <p className="max-w-4xl text-[12px] leading-relaxed text-muted-foreground">
            USDN is issued by NIS Tech Ltd. Figures shown on this site are illustrative and will be
            replaced by the published monthly attestations. USDN is not offered to U.S. persons or
            in restricted jurisdictions. Nothing on this site is investment advice or an offer to
            sell securities. Digital assets carry risk, including the risk of total loss.
          </p>
          <div className="mt-6 flex flex-col gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 NIS Tech Ltd. All rights reserved.</span>
            <span>Registered in the British Virgin Islands · Company no. 2084471</span>
          </div>
        </div>
      </div>
    </footer>
  );
}