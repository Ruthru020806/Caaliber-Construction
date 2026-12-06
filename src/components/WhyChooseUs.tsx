import { BadgeCheck } from 'lucide-react';
import LazyImage from './LazyImage';
import { FadeIn, SectionHeading } from './ui';
import { IMAGES, WHY_US } from '../data/content';

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-24 lg:py-32" aria-label="Why choose us">
      <div className="container-section">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <SectionHeading
              align="left"
              eyebrow="Why Choose Us"
              title="The Trusted Partner Behind Landmark Projects"
              subtitle="Eight reasons why homeowners, businesses and industries across South India choose Caaliber Construction."
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {WHY_US.map((reason, i) => (
                <FadeIn key={reason.title} delay={i * 0.07}>
                  <li className="group flex h-full items-start gap-3 rounded-2xl border border-primary-100/70 bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-card">
                    <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-500 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                    <div>
                      <h3 className="text-sm font-semibold text-primary-900">{reason.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{reason.description}</p>
                    </div>
                  </li>
                </FadeIn>
              ))}
            </ul>
          </div>

          <FadeIn direction="right" className="order-1 lg:order-2">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-lift">
                <LazyImage
                  src={IMAGES.cta}
                  alt="Modern construction site with multiple cranes in progress"
                  className="aspect-[4/5] w-full sm:aspect-[3/2] lg:aspect-[4/5]"
                />
              </div>
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/25 bg-white/15 p-5 backdrop-blur-md sm:left-8 sm:right-auto sm:max-w-xs">
                <p className="font-heading text-2xl font-bold text-white">2 states</p>
                <p className="mt-1 text-sm text-primary-50">
                  serving Tamil Nadu and Karnataka with construction expertise
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
