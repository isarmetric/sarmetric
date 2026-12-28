import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { FaqSection } from "@/components/site/FaqSection";
import { faqPageJsonLd, pageHead, serviceJsonLd } from "@/lib/seo";
import hero from "@/assets/hero-home.jpg";
import { messagesForLocale } from "@/i18n/fromMatches";
import { useT } from "@/i18n/context";

export const Route = createFileRoute("/space-monitoring")({
  loader: ({ context }) => ({ locale: context.locale }),
  head: ({ loaderData }) => {
    const t = messagesForLocale(loaderData?.locale);
    return pageHead({
      title: t.meta.spaceMonitoring.title,
      description: t.meta.spaceMonitoring.description,
      path: "/space-monitoring",
      image: hero,
      breadcrumbs: [
        { name: t.common.home, path: "/" },
        { name: t.footer.capabilities.spaceMonitoring, path: "/space-monitoring" },
      ],
      jsonLd: [
        serviceJsonLd({
          name: t.footer.capabilities.spaceMonitoring,
          description: t.meta.spaceMonitoring.description,
          path: "/space-monitoring",
        }),
        faqPageJsonLd(t.faqs.spaceMonitoring),
      ],
    });
  },
  component: SpaceMonitoringPage,
});

function SpaceMonitoringPage() {
  const t = useT();

  const modes = [
    {
      title: t.landings.spaceMonitoring.modes.items.wideArea.title,
      body: t.landings.spaceMonitoring.modes.items.wideArea.body,
    },
    {
      title: t.landings.spaceMonitoring.modes.items.focused.title,
      body: t.landings.spaceMonitoring.modes.items.focused.body,
    },
    {
      title: t.landings.spaceMonitoring.modes.items.historical.title,
      body: t.landings.spaceMonitoring.modes.items.historical.body,
    },
  ];

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t.landings.spaceMonitoring.hero.eyebrow}
        title={t.landings.spaceMonitoring.hero.title}
        subtitle={t.landings.spaceMonitoring.hero.subtitle}
        image={hero}
        imageAlt="Earth horizon illustrating space monitoring from orbit"
      />

      <section className="container-x space-y-4 py-20 md:py-28">
        <div className="grid gap-6 rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:grid-cols-12 md:p-8">
          <h2 className="text-display text-3xl md:col-span-4 md:text-4xl">
            {t.landings.spaceMonitoring.whyFromSpace.title}
          </h2>
          <div className="space-y-4 leading-relaxed text-foreground/75 md:col-span-8">
            {t.landings.spaceMonitoring.whyFromSpace.paragraphs.map((p, i) => {
              const parts = p.split(/\{|\}/);
              return (
                <p key={i}>
                  {parts.reduce<React.ReactNode[]>((acc, part, j) => {
                    if (part === "insarAnalytics") {
                      acc.push(
                        <Link key={j} to="/insar-analytics" className="underline underline-offset-4 hover:text-foreground">
                          {t.landings.spaceMonitoring.whyFromSpace.links.insarAnalytics}
                        </Link>,
                      );
                    } else if (part === "insarSolutions") {
                      acc.push(
                        <Link key={j} to="/insar-solutions" className="underline underline-offset-4 hover:text-foreground">
                          {t.landings.spaceMonitoring.whyFromSpace.links.insarSolutions}
                        </Link>,
                      );
                    } else if (part) {
                      acc.push(part);
                    }
                    return acc;
                  }, [])}
                </p>
              );
            })}
          </div>
        </div>

        <div>
          <div className="grid gap-4 md:grid-cols-3">
            {modes.map((mode) => (
              <div key={mode.title} className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:p-7">
                <h3 className="text-display mb-3 text-2xl">{mode.title}</h3>
                <p className="text-foreground/70">{mode.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:grid-cols-12 md:p-8">
          <h2 className="text-display text-3xl md:col-span-4 md:text-4xl">
            {t.landings.spaceMonitoring.fromOrbitToAction.title}
          </h2>
          <div className="space-y-4 leading-relaxed text-foreground/75 md:col-span-8">
            {t.landings.spaceMonitoring.fromOrbitToAction.paragraphs.map((p, i) => {
              const parts = p.split(/\{|\}/);
              return (
                <p key={i}>
                  {parts.reduce<React.ReactNode[]>((acc, part, j) => {
                    if (part === "technology") {
                      acc.push(
                        <Link key={j} to="/technology" className="underline underline-offset-4 hover:text-foreground">
                          {t.landings.spaceMonitoring.fromOrbitToAction.links.technology}
                        </Link>,
                      );
                    } else if (part === "glossary") {
                      acc.push(
                        <Link
                          key={j}
                          to="/resources/glossary/$term"
                          params={{ term: "space-monitoring" }}
                          className="underline underline-offset-4 hover:text-foreground"
                        >
                          {t.landings.spaceMonitoring.fromOrbitToAction.links.glossary}
                        </Link>,
                      );
                    } else if (part === "contact") {
                      acc.push(
                        <Link key={j} to="/contact" className="underline underline-offset-4 hover:text-foreground">
                          {t.landings.spaceMonitoring.fromOrbitToAction.links.contact}
                        </Link>,
                      );
                    } else if (part) {
                      acc.push(part);
                    }
                    return acc;
                  }, [])}
                </p>
              );
            })}
          </div>
        </div>
      </section>

      <FaqSection title={t.landings.spaceMonitoring.faqTitle} faqs={t.faqs.spaceMonitoring} />
      <CTASection
        title={t.landings.spaceMonitoring.ctaTitle}
        body={t.landings.spaceMonitoring.ctaBody}
        ctaLabel={t.landings.spaceMonitoring.ctaLabel}
      />
    </SiteLayout>
  );
}
