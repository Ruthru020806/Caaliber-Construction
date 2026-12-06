import { CheckCircle2 } from 'lucide-react';
import LazyImage from './LazyImage';
import { FadeIn, SectionHeading } from './ui';
import { ABOUT_CARDS, IMAGES } from '../data/content';

const HIGHLIGHTS = [
  'Privately-owned construction services company established in 2005',
  'State-of-the-art housing projects at affordable pricing',
  'Highly complex RMC plants across Tamil Nadu and Karnataka',
];

export default function About() {
  return (
    <section id="about" className="bg-white py-24 lg:py-32" aria-label="About the company">
      <div className="container-section">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <FadeIn direction="left" className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-lift">
              <LazyImage
                src={IMAGES.about}
                alt="Construction team collaborating on site"
                className="aspect-[4/3] w-full"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 hidden w-56 overflow-hidden rounded-2xl border-8 border-white shadow-lift sm:block lg:-right-8">
              <LazyImage
                src={IMAGES.aboutSecondary}
                alt="Concrete being poured at a construction site"
                className="aspect-square w-full"
              />
            </div>
            <div className="absolute -left-4 top-6 rounded-2xl bg-brand-gradient p-5 text-white shadow-lift lg:-left-8">
              <p className="font-heading text-3xl font-bold">2005</p>
              <p className="text-xs font-medium uppercase tracking-wider text-primary-100">Established</p>
            </div>
          </FadeIn>

          <div>
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title="About Caaliber Construction"
              subtitle="Engineering excellence, customer satisfaction, quality workmanship and timely delivery — a trusted construction partner."
            />
            <FadeIn delay={0.15} className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
              <p>
                Caaliber Construction is a privately-owned construction services company established in 2005. Over
                the years, the company has successfully completed numerous state-of-the-art housing projects at
                affordable pricing while also constructing highly complex Ready Mix Concrete (RMC) plants across
                Tamil Nadu and Karnataka.
              </p>
              <p>
                Our commitment to engineering excellence, customer satisfaction, quality workmanship and timely
                delivery has made us a trusted construction partner.
              </p>
            </FadeIn>

            <ul className="mt-8 space-y-3">
              {HIGHLIGHTS.map((item, i) => (
                <FadeIn key={item} delay={0.2 + i * 0.1}>
                  <li className="flex items-start gap-3 text-sm font-medium text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary-500" />
                    {item}
                  </li>
                </FadeIn>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_CARDS.map((card, i) => (
            <FadeIn key={card.title} delay={i * 0.1}>
              <div className="group h-full rounded-3xl border border-primary-100 bg-gradient-to-b from-primary-50 to-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-lift">
                <span className="font-heading text-4xl font-bold text-primary-200 transition-colors duration-300 group-hover:text-accent-500">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{card.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
