import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useT } from "@/i18n/context";
import heroHome from "@/assets/hero-home.jpg";

export function CTASection({
  title,
  body,
  ctaLabel,
  to = "/contact",
}: {
  title?: string;
  body?: string;
  ctaLabel?: string;
  to?: string;
}) {
  const t = useT();
  return (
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
            <h2 className="text-display text-section max-w-xl">{title ?? t.cta.defaultTitle}</h2>
            <p className="mt-4 max-w-lg text-foreground/70">{body ?? t.cta.defaultBody}</p>
            <Link
              to={to}
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm text-background transition hover:opacity-90"
            >
              {ctaLabel ?? t.cta.defaultLabel}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
