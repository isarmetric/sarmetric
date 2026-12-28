import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { pageHead } from "@/lib/seo";
import hero from "@/assets/hero-about.jpg";
import { messagesForLocale } from "@/i18n/fromMatches";
import { useT } from "@/i18n/context";

export const Route = createFileRoute("/about")({
  loader: ({ context }) => ({ locale: context.locale }),
  head: ({ loaderData }) => {
    const t = messagesForLocale(loaderData?.locale);
    return pageHead({
      title: t.meta.about.title,
      description: t.meta.about.description,
      path: "/about",
      image: hero,
      breadcrumbs: [
        { name: t.common.home, path: "/" },
        { name: t.nav.about, path: "/about" },
      ],
    });
  },
  component: AboutPage,
});

function AboutPage() {
  const t = useT();

  const values = [
    { n: "01", title: t.about.values.measurementFirst.title, body: t.about.values.measurementFirst.body },
    { n: "02", title: t.about.values.operatorGrade.title, body: t.about.values.operatorGrade.body },
    { n: "03", title: t.about.values.openByDefault.title, body: t.about.values.openByDefault.body },
  ];

  const timeline = [
    { year: t.about.timeline.seasat.year, title: t.about.timeline.seasat.title, body: t.about.timeline.seasat.body },
    { year: t.about.timeline.ers.year, title: t.about.timeline.ers.title, body: t.about.timeline.ers.body },
    { year: t.about.timeline.psinsar.year, title: t.about.timeline.psinsar.title, body: t.about.timeline.psinsar.body },
    { year: t.about.timeline.sentinel.year, title: t.about.timeline.sentinel.title, body: t.about.timeline.sentinel.body },
    { year: t.about.timeline.commercial.year, title: t.about.timeline.commercial.title, body: t.about.timeline.commercial.body },
    { year: t.about.timeline.founded.year, title: t.about.timeline.founded.title, body: t.about.timeline.founded.body },
    { year: t.about.timeline.esaBic.year, title: t.about.timeline.esaBic.title, body: t.about.timeline.esaBic.body },
  ];

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t.about.hero.eyebrow}
        title={t.about.hero.title}
        subtitle={t.about.hero.subtitle}
        image={hero}
        imageAlt="Mission control consoles"
        height="short"
      />

      <section className="container-x py-20 md:py-28">
        <ul className="grid gap-4 md:grid-cols-3">
          {values.map((v) => (
            <li key={v.n} className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:p-7">
              <div className="text-xs tracking-[0.24em] text-muted-foreground">{v.n}</div>
              <h3 className="text-display mt-3 text-2xl">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/70">{v.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-white/10">
        <div className="container-x py-20 md:py-28">
          <ul className="grid gap-4">
            {timeline.map((item) => (
              <li
                key={item.year}
                className="grid gap-4 rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:grid-cols-12 md:items-start md:p-7"
              >
                <div className="text-display text-2xl md:col-span-2">{item.year}</div>
                <div className="text-foreground md:col-span-3">{item.title}</div>
                <div className="text-sm leading-relaxed text-foreground/70 md:col-span-7">{item.body}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection title={t.about.ctaTitle} ctaLabel={t.about.ctaLabel} />
    </SiteLayout>
  );
}
