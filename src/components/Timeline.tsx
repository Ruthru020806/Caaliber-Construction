import { motion } from 'framer-motion';
import { FadeIn, SectionHeading } from './ui';
import { TIMELINE } from '../data/content';

export default function Timeline() {
  return (
    <section className="bg-gradient-to-b from-white via-primary-50 to-white py-24 lg:py-32" aria-label="Company milestones">
      <div className="container-section">
        <SectionHeading
          eyebrow="Our Journey"
          title="Milestones That Shaped Us"
          subtitle="Two decades of steady growth, from a single office in Madurai to projects across two states."
        />

        <div className="relative mx-auto mt-16 max-w-4xl">
          <div className="absolute left-5 top-0 h-full w-0.5 bg-primary-200 md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />

          <ol className="space-y-10">
            {TIMELINE.map((item, i) => (
              <li key={item.year} className="relative md:grid md:grid-cols-2 md:gap-12">
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: 0.1 }}
                  className="absolute left-5 top-1 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center md:left-1/2"
                  aria-hidden="true"
                >
                  <span className="absolute h-4 w-4 rounded-full bg-accent-500/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent-500" />
                </motion.span>

                <FadeIn
                  direction={i % 2 === 0 ? 'left' : 'right'}
                  className={`pl-12 md:pl-0 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:col-start-2 md:pl-12'}`}
                >
                  <div className="group rounded-2xl border border-primary-100 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                    <span className="font-heading text-2xl font-bold text-primary-500">{item.year}</span>
                    <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                  </div>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
