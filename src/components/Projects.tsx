import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, ArrowRight, X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { FadeIn, SectionHeading } from './ui';
import LazyImage from './LazyImage';
import { PROJECTS } from '../data/content';

const CATEGORIES = ['All', 'Residential', 'RMC Plants'] as const;
type Category = (typeof CATEGORIES)[number];

export default function Projects() {
  const [active, setActive] = useState<Category>('All');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const filtered = active === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: number) => setLightbox((i) => (i === null ? null : (i + dir + filtered.length) % filtered.length)),
    [filtered.length],
  );

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, close, step]);

  const current = lightbox !== null ? filtered[lightbox] : null;

  return (
    <section id="projects" className="bg-gradient-to-b from-white via-primary-50 to-white py-24 lg:py-32" aria-label="Project showcase">
      <div className="container-section">
        <SectionHeading
          eyebrow="Portfolio"
          title="Our Projects"
          subtitle="A selection of residential and Ready Mix Concrete projects featured in the official Caaliber Construction portfolio."
        />

        <FadeIn delay={0.15}>
          <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active === cat}
                onClick={() => {
                  setActive(cat);
                  setLightbox(null);
                }}
                className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  active === cat
                    ? 'bg-primary-500 text-white shadow-soft'
                    : 'bg-white text-slate-600 hover:bg-primary-100 hover:text-primary-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        <motion.div layout className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.article
                layout
                key={project.name}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="group overflow-hidden rounded-3xl bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift"
              >
                <button
                  type="button"
                  onClick={() => setLightbox(i)}
                  aria-label={`Open ${project.name} in gallery`}
                  className="relative block aspect-[4/3] w-full overflow-hidden text-left"
                >
                  <LazyImage
                    src={project.image}
                    alt={`${project.name} - ${project.category} project in ${project.location}`}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-primary-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {project.category}
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center bg-primary-950/0 opacity-0 transition-all duration-300 group-hover:bg-primary-950/30 group-hover:opacity-100">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-primary-700 shadow-lift transition-transform duration-300 group-hover:scale-100 scale-75">
                      <ZoomIn className="h-6 w-6" aria-hidden="true" />
                    </span>
                  </span>
                </button>
                <div className="p-6">
                  <h3 className="text-lg font-semibold leading-snug">{project.name}</h3>
                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-primary-500" aria-hidden="true" /> {project.location}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightbox(i)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 transition-all duration-300 hover:gap-2.5 hover:text-primary-700"
                  >
                    View Gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-primary-950/90 p-4 backdrop-blur-md sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${current.name} project gallery`}
            onClick={close}
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close gallery"
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-primary-700 sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous project"
              className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-primary-700 sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next project"
              className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-white hover:text-primary-700 sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.figure
              key={current.name}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-lift"
            >
              <LazyImage src={current.image} alt={`${current.name} project photograph`} className="aspect-[16/9] w-full" eager />
              <figcaption className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold sm:text-2xl">{current.name}</h3>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-primary-500" aria-hidden="true" /> {current.location}
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-primary-50 px-4 py-1.5 text-xs font-semibold text-primary-700">
                    {current.category}
                  </span>
                </div>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
