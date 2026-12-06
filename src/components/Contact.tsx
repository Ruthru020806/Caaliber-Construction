import { supabase } from '../lib/supabase';
import { CheckCircle2, Loader2, Send, AlertCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { FadeIn, SectionHeading } from './ui';
import { BUDGET_RANGES, PROJECT_TYPES } from '../data/content';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const inputClasses =
  'w-full rounded-xl border border-primary-100 bg-white px-4 py-3 text-sm text-slate-700 placeholder:text-slate-400 shadow-sm transition-all duration-200 focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100';

const initialForm = { name: '', email: '', phone: '', projectType: '', budget: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>('idle');

  const update = (field: keyof typeof initialForm) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');

    const { error } = await supabase.from('quote_requests').insert({
      name: form.name,
      email: form.email,
      phone: form.phone || null,
      project_type: form.projectType || null,
      budget: form.budget || null,
      message: form.message || null,
    });

    if (error) {
      setStatus('error');
      return;
    }
    setForm(initialForm);
    setStatus('success');
  }

  return (
    <section id="contact" className="bg-white py-24 lg:py-32" aria-label="Contact us">
      <div className="container-section">
        <SectionHeading
          eyebrow="Contact Us"
          title="Get Your Free Quote Today"
          subtitle="Tell us about your project and our team will get back to you with a detailed, no-obligation estimate."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-5">
          <FadeIn direction="left" className="lg:col-span-2">
            <div className="h-full rounded-3xl bg-brand-gradient p-8 text-white shadow-lift sm:p-10">
              <h3 className="text-2xl font-bold text-white">Contact Information</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-100">
                Tell us about your home, design, planning or RMC project and our team will guide you through the next step.
              </p>

              <dl className="mt-8 space-y-6 text-sm">
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-accent-400">Construction Office</dt>
                  <dd className="mt-1.5 leading-relaxed text-primary-50">
                    12-51 Nethaji Main Road, New Vilangudi,
                    <br />
                    Madurai, Tamil Nadu, India - 625018
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-accent-400">Phone</dt>
                  <dd className="mt-1.5">
                    <a href="tel:+919843973537" className="transition hover:text-accent-400">
                      +91 98439 73537
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-accent-400">Email</dt>
                  <dd className="mt-1.5">
                    <a href="mailto:enquiry@caaliberconstruction.com" className="break-all transition hover:text-accent-400">
                      enquiry@caaliberconstruction.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-accent-400">Business Hours</dt>
                  <dd className="mt-1.5 leading-relaxed text-primary-50">
                    Monday – Friday: 9 AM – 5 PM
                    <br />
                    Saturday: 10 AM – 2 PM
                    <br />
                    Sunday: 10 AM – 2 PM
                    <br />
                    <span className="mt-1 inline-flex items-center gap-1.5 font-medium text-accent-400">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
                      </span>
                      Support Available 24 Hours
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </FadeIn>

          <FadeIn direction="right" className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="h-full rounded-3xl border border-primary-100/70 bg-white p-8 shadow-card sm:p-10"
              aria-label="Quote request form"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-primary-900">
                    Name <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input id="name" type="text" required value={form.name} onChange={update('name')} placeholder="Your full name" className={inputClasses} autoComplete="name" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-primary-900">
                    Email <span className="text-red-500" aria-hidden="true">*</span>
                  </label>
                  <input id="email" type="email" required value={form.email} onChange={update('email')} placeholder="you@example.com" className={inputClasses} autoComplete="email" />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-primary-900">
                    Phone
                  </label>
                  <input id="phone" type="tel" value={form.phone} onChange={update('phone')} placeholder="+91 00000 00000" className={inputClasses} autoComplete="tel" />
                </div>
                <div>
                  <label htmlFor="projectType" className="mb-1.5 block text-sm font-medium text-primary-900">
                    Project Type
                  </label>
                  <select id="projectType" value={form.projectType} onChange={update('projectType')} className={inputClasses}>
                    <option value="">Select a project type</option>
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="budget" className="mb-1.5 block text-sm font-medium text-primary-900">
                    Budget
                  </label>
                  <select id="budget" value={form.budget} onChange={update('budget')} className={inputClasses}>
                    <option value="">Select a budget range</option>
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-primary-900">
                    Message
                  </label>
                  <textarea id="message" rows={4} value={form.message} onChange={update('message')} placeholder="Tell us about your project requirements..." className={inputClasses} />
                </div>
              </div>

              {status === 'success' && (
                <p role="status" className="mt-5 flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  Thank you! Your request has been received. Our team will contact you shortly.
                </p>
              )}
              {status === 'error' && (
                <p role="alert" className="mt-5 flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  Something went wrong while sending your request. Please try again or call us directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-primary mt-7 w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending...
                  </>
                ) : (
                  <>
                    Submit Request <Send className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </FadeIn>
        </div>

        <FadeIn delay={0.2} className="mt-14">
          <div className="overflow-hidden rounded-3xl shadow-card">
            <iframe
              title="Caaliber Construction office location in Madurai"
              src="https://www.google.com/maps?q=New%20Vilangudi%2C%20Madurai%2C%20Tamil%20Nadu%20625018&output=embed"
              className="h-80 w-full border-0 sm:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
