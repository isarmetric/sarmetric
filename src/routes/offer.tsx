import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { FaqSection } from "@/components/site/FaqSection";
import { faqPageJsonLd, pageHead, serviceJsonLd } from "@/lib/seo";
import satellite from "@/assets/offer/hero.jpg";
import bridgeMap from "@/assets/offer/bridge.jpg";
import corridor from "@/assets/offer/corridor.jpg";
import costGround from "@/assets/offer/cost-ground.jpg";
import costDrone from "@/assets/offer/cost-drone.jpg";
import sateliteScan from "@/assets/satelite-scan.jpeg";
import { messagesForLocale } from "@/i18n/fromMatches";
import { useT } from "@/i18n/context";

const sectorLinks = [
  { key: "critical", to: "/solutions/infrastructure" },
  { key: "energy", to: undefined },
  { key: "roads", to: "/solutions/infrastructure" },
  { key: "rail", to: "/solutions/infrastructure" },
  { key: "construction", to: "/solutions/structural" },
  { key: "generation", to: undefined },
  { key: "fuels", to: "/solutions/oil-gas" },
  { key: "mining", to: "/solutions/mining" },
  { key: "insurance", to: "/solutions/insurance" },
] as const;

export const Route = createFileRoute("/offer")({
  loader: ({ context }) => ({ locale: context.locale }),
  head: ({ loaderData }) => {
    const t = messagesForLocale(loaderData?.locale);
    return pageHead({
      title: t.meta.offer.title,
      description: t.meta.offer.description,
      path: "/offer",
      image: satellite,
      breadcrumbs: [
        { name: t.common.home, path: "/" },
        { name: t.nav.offer, path: "/offer" },
      ],
      jsonLd: [
        serviceJsonLd({
          name: t.meta.offer.title.split("|")[0].trim(),
          description: t.meta.offer.description,
          path: "/offer",
        }),
        faqPageJsonLd(t.faqs.offer),
      ],
    });
  },
  component: OfferPage,
});

function OfferPage() {
  const t = useT();

  return (
    <SiteLayout>
      <PageHero
        eyebrow={t.offer.hero.eyebrow}
        title={t.offer.hero.title}
        subtitle={t.offer.hero.subtitle}
        image={satellite}
        imageAlt={t.offer.figures.heroAlt}
      >
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm text-background transition hover:opacity-90"
        >
          {t.offer.hero.primaryCta}
          <ArrowRight size={16} />
        </Link>
        <a
          href="https://demo.sarmetrics.pl"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-foreground/85 transition hover:border-white/40 hover:text-foreground"
        >
          {t.offer.hero.secondaryCta}
          <ArrowUpRight size={16} />
        </a>
      </PageHero>

      <section className="border-y border-white/10">
        <div className="container-x grid gap-px bg-white/10 sm:grid-cols-2 md:grid-cols-4">
          {t.offer.proof.map((item) => (
            <div key={item.label} className="bg-[oklch(0.08_0_0)] px-6 py-8 md:py-10">
              <div className="text-display text-3xl md:text-4xl">{item.value}</div>
              <p className="mt-3 text-sm text-foreground/70">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x py-20 md:py-28">
        <div className="mb-12 max-w-3xl">
          <h2 className="text-display text-section">{t.offer.economics.title}</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-[1.25rem] border border-white/10 bg-card/80 p-8 md:p-10">
            <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
              {t.offer.economics.withoutLabel}
            </div>
            <div className="text-display mt-6 text-5xl md:text-6xl">{t.offer.economics.withoutValue}</div>
            <div className="mt-2 text-sm uppercase tracking-[0.2em] text-foreground/60">
              {t.offer.economics.withoutUnit}
            </div>
            <p className="mt-6 max-w-md text-foreground/70">{t.offer.economics.withoutBody}</p>
          </div>
          <div className="rounded-[1.25rem] border border-white/10 bg-card p-8 md:p-10">
            <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
              {t.offer.economics.withLabel}
            </div>
            <div className="text-display mt-6 text-5xl md:text-6xl">{t.offer.economics.withValue}</div>
            <div className="mt-2 text-sm uppercase tracking-[0.2em] text-foreground/60">
              {t.offer.economics.withUnit}
            </div>
            <p className="mt-6 max-w-md text-foreground/75">{t.offer.economics.withBody}</p>
          </div>
        </div>

        <h3 className="text-display mt-16 text-2xl md:text-3xl">{t.offer.economics.pointsTitle}</h3>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {t.offer.economics.points.map((point, index) => (
            <li key={point.title} className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:p-7">
              <div className="mb-4 text-xs tracking-[0.24em] text-muted-foreground">0{index + 1}</div>
              <h4 className="text-display text-xl">{point.title}</h4>
              <p className="mt-3 text-foreground/70">{point.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-3xl text-sm text-muted-foreground">{t.offer.economics.note}</p>
      </section>

      <section className="border-t border-white/10">
        <div className="container-x py-16 md:py-24">
          <div className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:p-8">
            <CostComparison
              areaLabel={t.offer.comparison.areaLabel}
              costLabel={t.offer.comparison.costLabel}
              columns={[
                {
                  title: t.offer.comparison.ground,
                  cost: t.offer.comparison.groundCost,
                  image: costGround,
                  area: "38%",
                  costWidth: "28%",
                  costColor: "oklch(0.55 0.04 50)",
                },
                {
                  title: t.offer.comparison.drones,
                  cost: t.offer.comparison.dronesCost,
                  image: costDrone,
                  area: "62%",
                  costWidth: "100%",
                  costColor: "oklch(0.62 0.08 25)",
                },
                {
                  title: t.offer.comparison.insar,
                  cost: t.offer.comparison.insarCost,
                  image: sateliteScan,
                  area: "100%",
                  costWidth: "9%",
                  costColor: "oklch(0.72 0.08 230)",
                  highlight: true,
                  imageAlt: t.offer.comparison.insarImageAlt,
                },
              ]}
            />
          </div>
          <p className="mt-4 max-w-3xl text-sm text-muted-foreground">{t.offer.figures.costCaption}</p>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="container-x py-16 md:py-24">
          <figure>
            <div className="site-frame overflow-hidden rounded-[1.5rem] border border-white/10 bg-card">
              <img
                src={bridgeMap}
                alt={t.offer.figures.bridgeAlt}
                className="block max-h-[80vh] w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-4 text-sm text-muted-foreground">
              {t.offer.figures.bridgeCaption}
            </figcaption>
          </figure>
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            <div className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:p-8">
              <h2 className="text-display text-3xl md:text-4xl">{t.offer.explain.isTitle}</h2>
              <p className="mt-4 text-foreground/75 leading-relaxed">{t.offer.explain.isBody}</p>
            </div>
            <div className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:p-8">
              <h2 className="text-display text-3xl md:text-4xl">{t.offer.explain.forTitle}</h2>
              <p className="mt-4 text-foreground/75 leading-relaxed">{t.offer.explain.forBody}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="container-x py-20 md:py-28">
          <div className="mb-12 max-w-3xl">
            <h2 className="text-display text-section">{t.offer.benefits.title}</h2>
          </div>
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t.offer.benefits.items.map((item) => (
              <li key={item.title} className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:p-8">
                <h3 className="text-display text-2xl">{item.title}</h3>
                <p className="mt-3 text-foreground/70">{item.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-[1.25rem] border border-white/10 bg-card p-6 md:p-8">
            <h3 className="text-display text-2xl">{t.offer.platform.title}</h3>
            <p className="mt-3 text-foreground/70">{t.offer.platform.body}</p>
            <Link
              to="/technology"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-foreground/85 transition hover:border-white/40 hover:text-foreground"
            >
              {t.offer.platform.link}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="container-x grid gap-8 py-20 md:grid-cols-12 md:py-28">
          <div className="site-frame overflow-hidden rounded-[1.25rem] border border-white/10 md:col-span-5">
            <img
              src={corridor}
              alt={t.offer.figures.usesAlt}
              className="h-72 w-full object-cover md:h-full md:min-h-[36rem]"
            />
          </div>
          <div className="md:col-span-7">
            <h2 className="text-display text-section mt-4">{t.offer.uses.title}</h2>
            <ol className="mt-8 grid gap-4">
              {t.offer.uses.items.map((item, index) => (
                <li key={item.title} className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6">
                  <div className="mb-3 text-xs tracking-[0.24em] text-muted-foreground">0{index + 1}</div>
                  <h3 className="text-display text-2xl">{item.title}</h3>
                  <p className="mt-3 text-foreground/70">{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="container-x py-20 md:py-28">
          <h2 className="text-display text-section max-w-4xl">{t.offer.sectors.title}</h2>
          <p className="mt-6 max-w-2xl text-foreground/70">{t.offer.sectors.intro}</p>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {sectorLinks.map((sector) => {
              const item = t.offer.sectors.items[sector.key];
              return (
                <li key={sector.key} className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:p-7">
                  <h3 className="text-display text-2xl">{item.title}</h3>
                  <p className="mt-3 text-foreground/70">{item.body}</p>
                  {sector.to ? (
                    <Link
                      to={sector.to}
                      className="mt-4 inline-flex items-center gap-2 text-sm text-foreground/80 transition hover:text-foreground"
                    >
                      {t.common.readMore}
                      <ArrowRight size={14} />
                    </Link>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <FaqSection eyebrow={t.offer.faqEyebrow} title={t.offer.faqTitle} faqs={t.faqs.offer} />

      <CTASection title={t.offer.ctaTitle} body={t.offer.ctaBody} ctaLabel={t.offer.ctaLabel} />
    </SiteLayout>
  );
}

function CostComparison({
  areaLabel,
  costLabel,
  columns,
}: {
  areaLabel: string;
  costLabel: string;
  columns: {
    title: string;
    cost: string;
    image: string;
    area: string;
    costWidth: string;
    costColor: string;
    highlight?: boolean;
    imageAlt?: string;
  }[];
}) {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {columns.map((column) => (
        <div
          key={column.title}
          className={
            column.highlight
              ? "rounded-[1.25rem] border border-[oklch(0.72_0.08_230_/_0.6)] bg-[oklch(0.72_0.08_230_/_0.08)] p-5 shadow-[0_0_60px_oklch(0.72_0.08_230_/_0.35),inset_0_0_30px_oklch(0.72_0.08_230_/_0.12)] md:p-6"
              : "rounded-[1.25rem] border border-transparent p-5 md:p-6"
          }
        >
          <img src={column.image} alt={column.imageAlt ?? ""} className="mb-6 aspect-square w-full rounded-xl object-cover" />
          <h3 className={column.highlight ? "text-display text-2xl text-[oklch(0.86_0.06_230)]" : "text-display text-2xl"}>
            {column.title}
          </h3>
          <div className="mt-8 text-xs uppercase tracking-[0.2em] text-muted-foreground">{areaLabel}</div>
          <div className="mt-2 h-px bg-white/10">
            <div className="h-px bg-foreground/70" style={{ width: column.area }} />
          </div>
          <div className="mt-6 flex items-end justify-between gap-4 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span>{costLabel}</span>
            <span
              className={
                column.highlight
                  ? "text-lg normal-case tracking-normal text-[oklch(0.86_0.06_230)] drop-shadow-[0_0_12px_oklch(0.72_0.08_230_/_0.8)]"
                  : "text-base normal-case tracking-normal text-foreground"
              }
            >
              {column.cost}
            </span>
          </div>
          <div className="mt-2 h-px bg-white/10">
            <div className="h-px" style={{ width: column.costWidth, backgroundColor: column.costColor }} />
          </div>
        </div>
      ))}
    </div>
  );
}
