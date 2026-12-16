import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import { updates } from "@/lib/siteData";

export const Route = createFileRoute("/_site/news")({
  head: () => ({
    meta: [
      { title: "Newsroom & updates — USDN by NIS Tech" },
      {
        name: "description",
        content:
          "Announcements from NIS Tech: reserve policy, attestation appointments, network deployments and the USDN launch plan.",
      },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Newsroom"
        title="What changed, and when."
        intro="Policy decisions, operational appointments and launch milestones, published as they happen rather than collected into a quarterly update."
        meta={["Updated 12 Dec 2026", "Pre-launch"]}
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
          <div className="space-y-px border border-border bg-border">
            {updates.map((item) => (
              <article key={item.title} className="group bg-background p-7 lg:p-10">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                    {item.date}
                  </span>
                  <span className="border border-primary/30 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-primary">
                    {item.tag}
                  </span>
                </div>
                <h2 className="mt-4 max-w-3xl font-display text-xl leading-snug tracking-tight transition-colors group-hover:text-primary lg:text-2xl">
                  {item.title}
                </h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 border border-border bg-card p-8">
            <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-primary">
              Media enquiries
            </p>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
              For interviews, statements or diligence materials, contact the NIS Tech communications
              desk through the contact page and note “media” in your message.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}