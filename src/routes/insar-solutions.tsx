import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { FaqSection } from "@/components/site/FaqSection";
import { faqPageJsonLd, pageHead, serviceJsonLd } from "@/lib/seo";
import hero from "@/assets/hero-solutions.jpg";
import { messagesForLocale } from "@/i18n/fromMatches";
import { useT, useI18n } from "@/i18n/context";
import { localizedOfferings } from "@/i18n/localized";

export const Route = createFileRoute("/insar-solutions")({
  loader: ({ context }) => ({ locale: context.locale }),
  head: ({ loaderData }) => {
    const t = messagesForLocale(loaderData?.locale);
    return pageHead({
      title: t.meta.insarSolutions.title,
      description: t.meta.insarSolutions.description,
      path: "/insar-solutions",
      image: hero,
      breadcrumbs: [
        { name: t.common.home, path: "/" },
        { name: t.footer.capabilities.insarSolutions, path: "/insar-solutions" },
      ],
      jsonLd: [
        serviceJsonLd({
          name: t.footer.capabilities.insarSolutions,
          description: t.meta.insarSolutions.description,
          path: "/insar-solutions",
        }),
        faqPageJsonLd(t.faqs.insarSolutions),
      ],
    });
  },
  component: InsarSolutionsPage,
});

function InsarSolutionsPage() {
  const t = useT();
  const { locale } = useI18n();
  const offerings = localizedOfferings(locale);

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t.landings.insarSolutions.hero.eyebrow}
        title={t.landings.insarSolutions.hero.title}
        subtitle={t.landings.insarSolutions.hero.subtitle}
        image={hero}
        imageAlt="Earth observation context for InSAR solutions"
      />

      <section className="container-x py-20 md:py-28">
        <div className="mb-12 grid gap-8 rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:grid-cols-12 md:p-8">
          <h2 className="text-display text-3xl md:col-span-4 md:text-4xl">
            {t.landings.insarSolutions.whyDedicated.title}
          </h2>
          <div className="space-y-4 leading-relaxed text-foreground/75 md:col-span-8">
            {t.landings.insarSolutions.whyDedicated.paragraphs.map((p, i) => {
              const parts = p.split(/\{|\}/);
              return (
                <p key={i}>
                  {parts.reduce<React.ReactNode[]>((acc, part, j) => {
                    if (part === "insarAnalytics") {
                      acc.push(
                        <Link key={j} to="/insar-analytics" className="underline underline-offset-4 hover:text-foreground">
                          {t.landings.insarSolutions.whyDedicated.links.insarAnalytics}
                        </Link>,
                      );
                    } else if (part === "technology") {
                      acc.push(
                        <Link key={j} to="/technology" className="underline underline-offset-4 hover:text-foreground">
                          {t.landings.insarSolutions.whyDedicated.links.technology}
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

        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {offerings.map((o) => (
            <li key={o.slug}>
              <Link
                to={o.to}
                className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-white/10 bg-card transition hover:border-white/25"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={o.image}
                    alt={`${o.title} InSAR monitoring`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[11px] tracking-[0.2em] text-foreground/85 backdrop-blur-sm">
                    {o.number}
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-display text-2xl">{o.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/70">{o.description}</p>
                  <div className="mt-5 inline-flex items-center gap-2 text-sm text-foreground/80 group-hover:text-foreground">
                    {t.landings.insarSolutions.open} <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-3xl text-foreground/70">
          {t.landings.insarSolutions.footer.split(/\{|\}/).reduce<React.ReactNode[]>((acc, part, i) => {
            if (part === "allSolutions") {
              acc.push(
                <Link key={i} to="/solutions" className="underline underline-offset-4 hover:text-foreground">
                  {t.landings.insarSolutions.footerLinks.allSolutions}
                </Link>,
              );
            } else if (part === "spaceMonitoring") {
              acc.push(
                <Link key={i} to="/space-monitoring" className="underline underline-offset-4 hover:text-foreground">
                  {t.landings.insarSolutions.footerLinks.spaceMonitoring}
                </Link>,
              );
            } else if (part) {
              acc.push(part);
            }
            return acc;
          }, [])}
        </p>
      </section>

      <FaqSection title={t.landings.insarSolutions.faqTitle} faqs={t.faqs.insarSolutions} />
      <CTASection title={t.landings.insarSolutions.ctaTitle} ctaLabel={t.landings.insarSolutions.ctaLabel} />
    </SiteLayout>
  );
}
