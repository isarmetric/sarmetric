import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { SpaceScene } from "@/components/site/SpaceScene";
import { pageHead } from "@/lib/seo";
import heroHome from "@/assets/hero-home.jpg";
import miningMap from "@/assets/mining_v2.png";
import infrastructureMap from "@/assets/infrastructure_v2.png";
import esaBicPolandLogo from "@/assets/esa-bic-poland-white.png";
import { messagesForLocale } from "@/i18n/fromMatches";
import { useT, useI18n } from "@/i18n/context";
import { localizedOfferings } from "@/i18n/localized";

export const Route = createFileRoute("/")({
  loader: ({ context }) => ({ locale: context.locale }),
  head: ({ loaderData }) => {
    const t = messagesForLocale(loaderData?.locale);
    return pageHead({
      title: t.meta.home.title,
      description: t.meta.home.description,
      path: "/",
      image: heroHome,
      breadcrumbs: [{ name: t.common.home, path: "/" }],
    });
  },
  component: HomePage,
});

function HomePage() {
  const t = useT();
  const { locale } = useI18n();
  const offerings = localizedOfferings(locale);

  const capabilities = [
    {
      n: "01",
      title: t.home.capabilities.items.millimetricPrecision.title,
      body: t.home.capabilities.items.millimetricPrecision.body,
    },
    {
      n: "02",
      title: t.home.capabilities.items.wideAreaCoverage.title,
      body: t.home.capabilities.items.wideAreaCoverage.body,
    },
    {
      n: "03",
      title: t.home.capabilities.items.allWeatherSar.title,
      body: t.home.capabilities.items.allWeatherSar.body,
    },
    {
      n: "04",
      title: t.home.capabilities.items.historicalArchive.title,
      body: t.home.capabilities.items.historicalArchive.body,
    },
  ];

  return (
    <SiteLayout>
      <section className="relative overflow-hidden bg-black pt-28 md:pt-36">
        <SpaceScene />
        <div className="container-x relative pb-10 text-center md:pb-14">
          <h1 className="text-display text-hero mx-auto max-w-4xl fade-up">{t.home.hero.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-foreground/70 md:text-lg fade-up">
            {t.home.hero.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 fade-up">
            <a
              href="https://open.sarmetrics.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm text-background transition hover:opacity-90"
            >
              {t.home.hero.exploreDemo}
              <ArrowUpRight size={16} />
            </a>
            <Link
              to="/offer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-foreground/85 transition hover:border-white/40 hover:text-foreground"
            >
              {t.home.hero.seeOffer}
            </Link>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-foreground/60 fade-up">
            <Link to="/insar-solutions" className="inline-flex items-center gap-1.5 hover:text-foreground">
              {t.home.hero.insarSolutions}
              <ArrowUpRight size={14} />
            </Link>
            <Link to="/technology" className="inline-flex items-center gap-1.5 hover:text-foreground">
              {t.home.hero.howInsarWorks}
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="container-x relative pb-16 md:pb-24">
          <div className="site-frame overflow-hidden rounded-[1.5rem] border border-white/10 bg-card shadow-[0_30px_80px_oklch(0_0_0_/_0.45)]">
            <div className="flex flex-col gap-1 border-b border-white/10 px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:tracking-[0.22em] md:px-5">
              <span>{t.home.hero.eyebrow}</span>
              <span>{t.home.capabilities.items.millimetricPrecision.title}</span>
            </div>
            <div className="relative">
              <img
                src={miningMap}
                alt="InSAR displacement map of a mine"
                className="block h-auto w-full"
                loading="eager"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5">
                <div className="inline-flex rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-foreground/80 backdrop-blur-sm">
                  {t.home.capabilities.items.allWeatherSar.title}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10">
        <div className="container-x grid gap-8 py-8 md:grid-cols-12 md:items-center md:py-10">
          <div className="md:col-span-6">
            <p className="max-w-md text-sm leading-relaxed text-foreground/65">{t.home.supportedBy.text}</p>
          </div>
          <div className="md:col-span-6 md:flex md:justify-end">
            <img
              src={esaBicPolandLogo}
              alt="ESA Business Incubation Centre Poland"
              className="h-auto w-full max-w-[280px] object-contain md:max-w-[340px]"
            />
          </div>
        </div>
        <div className="container-x grid gap-px border-t border-white/10 bg-white/10 sm:grid-cols-3">
          {capabilities.slice(0, 3).map((item) => (
            <div key={item.n} className="bg-[oklch(0.08_0_0)] py-5 sm:px-6">
              <div className="text-xs tracking-[0.24em] text-muted-foreground">{item.n}</div>
              <div className="mt-2 text-sm text-foreground">{item.title}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="mb-12 max-w-3xl md:mb-16">
          <h2 className="text-display text-section">{t.home.solutions.title}</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {offerings.map((o) => (
            <Link
              key={o.slug}
              to={o.to}
              className="group overflow-hidden rounded-[1.25rem] border border-white/10 bg-card transition hover:border-white/25"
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
              <div className="p-6">
                <h3 className="text-display text-2xl">{o.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/70">{o.tagline}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm text-foreground/80 group-hover:text-foreground">
                  {t.home.solutions.readMore}
                  <ArrowRight size={14} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="container-x grid gap-12 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-5">
            <h2 className="text-display text-section max-w-md">{t.home.capabilities.title}</h2>
            <div className="site-frame mt-10 hidden overflow-hidden rounded-[1.25rem] border border-white/10 md:block">
              <img
                src={infrastructureMap}
                alt="InSAR displacement map of a road and rail network"
                className="h-auto w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <ul className="grid gap-4 md:col-span-7">
            {capabilities.map((c) => (
              <li key={c.n} className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:p-7">
                <div className="text-xs tracking-[0.24em] text-muted-foreground">{c.n}</div>
                <h3 className="text-display mt-3 text-2xl">{c.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/70">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x pb-20 md:pb-28">
        <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-card">
          <div className="grid md:grid-cols-12">
            <div className="relative min-h-[220px] md:col-span-5">
              <img
                src={heroHome}
                alt="Satellite over Earth's horizon for space monitoring"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/40 md:to-card" />
            </div>
            <div className="flex flex-col justify-center p-8 md:col-span-7 md:p-12">
              <h2 className="text-display text-section max-w-xl">{t.cta.defaultTitle}</h2>
              <p className="mt-4 max-w-lg text-foreground/70">{t.cta.defaultBody}</p>
              <Link
                to="/contact"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm text-background transition hover:opacity-90"
              >
                {t.cta.defaultLabel}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
