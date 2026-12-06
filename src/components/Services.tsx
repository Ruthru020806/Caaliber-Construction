import {
  BadgeCheck,
  ClipboardList,
  DraftingCompass,
  House,
  Paintbrush,
  Trees,
  type LucideIcon,
} from 'lucide-react';
import { FadeIn, SectionHeading } from './ui';
import { SERVICES } from '../data/content';

const ICONS: Record<string, LucideIcon> = {
  ClipboardList,
  Trees,
  Paintbrush,
  House,
  DraftingCompass,
  BadgeCheck,
};

export default function Services() {
  return (
    <section id="services" className="bg-gradient-to-b from-primary-50 via-white to-white py-24 lg:py-32" aria-label="Our services">
      <div className="container-section">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Services"
          subtitle="Six focused services for planning, design, approvals and complete housing delivery."
        />

        <div className="mx-auto mt-16 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <FadeIn key={service.title} delay={(i % 5) * 0.08} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-primary-100/70 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:border-primary-200 hover:shadow-lift">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-primary-100/60 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  />
                  <div className="relative mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="relative text-base font-semibold leading-snug">{service.title}</h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-slate-600">{service.description}</p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
