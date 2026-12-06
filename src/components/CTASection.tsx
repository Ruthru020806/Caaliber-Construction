import { ArrowRight, PhoneCall } from 'lucide-react';
import { FadeIn } from './ui';
import { IMAGES } from '../data/content';

export default function CTASection() {
  return (
    <section className="relative overflow-hidden py-24 lg:py-32" aria-label="Start your project">
      <div className="absolute inset-0">
        <img
          src={IMAGES.cta}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-primary-950/80" />
      </div>

      <div className="container-section relative">
        <FadeIn>
          <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/20 bg-white/10 p-10 text-center shadow-lift backdrop-blur-xl sm:p-14">
            <span className="mb-5 inline-block rounded-full bg-accent-500 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary-950">
              Let&apos;s Build Together
            </span>
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Have a Project in Mind? Let&apos;s Make It a Landmark.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-primary-50">
              From your first sketch to the final handover, our engineers and managers deliver with precision.
              Get a free, no-obligation quote today.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a href="#contact" className="btn-primary">
                Get a Free Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="tel:+919843973537" className="btn-secondary">
                <PhoneCall className="h-4 w-4" aria-hidden="true" /> +91 98439 73537
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
