import { Globe2, Phone, Mail, MapPin } from 'lucide-react';
import { SERVICES } from '../data/content';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Our Team', href: '#team' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

const SOCIALS = [
  { label: 'Official website', icon: Globe2, href: 'https://caaliberconstruction.com/' },
];

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-primary-100" aria-label="Website footer">
      <div className="container-section grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-5 lg:py-20">
        <div className="lg:col-span-2">
          <a href="#home" className="flex items-center gap-2.5" aria-label="Caaliber Construction home">
            <img src="/caaliber-logo.png" alt="Caaliber Construction logo" className="h-12 w-auto rounded bg-white object-contain" width={180} height={50} />
          </a>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Caaliber Construction is a privately owned construction services company established in 2005. The company
            has completed state-of-the-art housing projects at affordable pricing and complex RMC plants across Tamil Nadu and Karnataka.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map(({ label, icon: Icon, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Caaliber Construction ${label}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500 hover:bg-accent-500 hover:text-primary-950"
              >
                <Icon className="h-4.5 w-4.5 h-[18px] w-[18px]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Quick links">
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="inline-block transition hover:translate-x-1 hover:text-accent-400">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Services">
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s.title}>
                <a href="#services" className="inline-block transition hover:translate-x-1 hover:text-accent-400">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href="tel:+919843973537" className="flex items-start gap-3 transition hover:text-accent-400">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" aria-hidden="true" />
                +91-9843973537
              </a>
            </li>
            <li>
              <a href="mailto:enquiry@caaliberconstruction.com" className="flex items-start gap-3 break-all transition hover:text-accent-400">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" aria-hidden="true" />
                enquiry@caaliberconstruction.com
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" aria-hidden="true" />
              <span>
                12-51 Nethaji Main Road, New Vilangudi,
                <br />
                Madurai, Tamil Nadu, India - 625018
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6">
        <p className="container-section text-center text-xs text-primary-200/80">
          Caaliber Construction. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
