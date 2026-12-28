import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { CTASection } from "@/components/site/CTASection";
import { pageHead, serviceJsonLd } from "@/lib/seo";
import { messagesForLocale } from "@/i18n/fromMatches";
import { localizedOfferingBySlug, localizedOfferings } from "@/i18n/localized";
import { getMessages } from "@/i18n/messages";
import { useT, useI18n } from "@/i18n/context";
import type { SolutionDetailContent } from "@/i18n/messages/types";
import type { Offering } from "@/lib/offerings";

export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ context, params }): { offering: Offering; content: SolutionDetailContent; locale: typeof context.locale } => {
    const offering = localizedOfferingBySlug(context.locale, params.slug);
    const messages = getMessages(context.locale);
    const content = messages.solutionPages[params.slug as keyof typeof messages.solutionPages];
    if (!offering || !content) throw notFound();
    return { offering, content, locale: context.locale };
  },
  head: ({ loaderData }) => {
    const t = messagesForLocale(loaderData?.locale);
    const o = loaderData?.offering;
    const title = o
      ? `${o.title} ${t.meta.solutionTemplate.titleSuffix}`
      : t.solutionDetail.notFound;
    const desc = o
      ? t.meta.solutionTemplate.descriptionTemplate(o.title, o.tagline)
      : t.meta.solutions.description;
    return pageHead({
      title,
      description: desc,
      path: o?.to ?? "/solutions",
      image: o?.image,
      breadcrumbs: o
        ? [
            { name: t.common.home, path: "/" },
            { name: t.nav.solutions, path: "/solutions" },
            { name: o.title, path: o.to },
          ]
        : undefined,
      jsonLd: o
        ? serviceJsonLd({
            name: `${o.title} InSAR monitoring`,
            description: desc,
            path: o.to,
          })
        : [],
    });
  },
  component: SolutionDetail,
  notFoundComponent: () => {
    const t = useT();
    return (
      <SiteLayout>
        <div className="container-x pt-40 pb-32">
          <h1 className="text-display text-section">{t.solutionDetail.notFound}</h1>
          <Link
            to="/solutions"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm text-foreground/85 transition hover:border-white/40 hover:text-foreground"
          >
            <ArrowLeft size={16} /> {t.solutionDetail.backToSolutions}
          </Link>
        </div>
      </SiteLayout>
    );
  },
});

function SolutionDetail() {
  const t = useT();
  const { locale } = useI18n();
  const data = Route.useLoaderData();
  const { offering, content } = data;
  const others = localizedOfferings(locale).filter((o) => o.slug !== offering.slug).slice(0, 3);

  return (
    <SiteLayout>
      <PageHero
        eyebrow={`${t.solutionDetail.eyebrow} · ${offering.number}`}
        title={offering.tagline}
        subtitle={offering.description}
        image={offering.image}
        imageAlt={offering.title}
        height="tall"
      />

      <section className="container-x py-20 md:py-28">
        <p className="mb-8 max-w-3xl text-xl leading-snug text-foreground/85 md:text-2xl">
          {content.intro}
        </p>
        <div className="grid gap-4">
          <Block label={t.solutionDetail.challenge} body={content.challenge} />
          <Block label={t.solutionDetail.approach} body={content.approach} />
          <Block label={t.solutionDetail.outcome} body={content.outcome} />
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="container-x py-16 md:py-24">
          <div className="grid gap-4 sm:grid-cols-3">
            {content.metrics.map((m) => (
              <div key={m.label} className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:p-8">
                <div className="text-display mb-3 text-3xl md:text-5xl">{m.value}</div>
                <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="container-x py-20 md:py-28">
          <h2 className="text-display text-section mb-12 max-w-3xl">{t.solutionDetail.includes}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {content.features.map((f) => (
              <div key={f.title} className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:p-8">
                <h3 className="text-display mb-3 text-xl md:text-2xl">{f.title}</h3>
                <p className="text-sm text-foreground/70">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="container-x grid gap-10 py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-4">
            <h2 className="text-display text-section">{t.solutionDetail.deliverables}</h2>
          </div>
          <ul className="grid gap-4 md:col-span-8">
            {content.deliverables.map((d, i) => (
              <li key={d} className="flex gap-6 rounded-[1.25rem] border border-white/10 bg-card/80 p-6">
                <span className="w-10 shrink-0 pt-1 text-xs tracking-[0.24em] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-lg text-foreground/85">{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="container-x py-20 md:py-28">
          <h2 className="text-display text-section mb-12 max-w-3xl">{t.solutionDetail.useCases}</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {content.useCases.map((u) => (
              <div key={u.title} className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:p-8">
                <h3 className="text-display mb-3 text-xl md:text-2xl">{u.title}</h3>
                <p className="text-sm text-foreground/70">{u.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-4 md:grid-cols-3">
          {others.map((o) => (
            <Link
              key={o.slug}
              to={o.to}
              className="group flex min-h-[220px] flex-col justify-between overflow-hidden rounded-[1.25rem] border border-white/10 bg-card p-6 transition hover:border-white/25 md:p-8"
            >
              <div className="text-xs tracking-[0.24em] text-muted-foreground">{o.number}</div>
              <div>
                <h3 className="text-display mb-2 text-2xl md:text-3xl">{o.title}</h3>
                <span className="inline-flex items-center gap-2 text-sm text-foreground/70 transition group-hover:text-foreground">
                  {t.solutionDetail.open} <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CTASection />
    </SiteLayout>
  );
}

function Block({ label, body }: { label: string; body: string }) {
  return (
    <div className="rounded-[1.25rem] border border-white/10 bg-card/80 p-6 md:p-8">
      <div className="mb-4 text-xs tracking-[0.24em] text-muted-foreground">{label}</div>
      <p className="text-xl leading-snug text-foreground/90 md:text-2xl">{body}</p>
    </div>
  );
}
