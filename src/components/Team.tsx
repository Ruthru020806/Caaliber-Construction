import { Linkedin } from 'lucide-react';
import LazyImage from './LazyImage';
import { FadeIn, SectionHeading } from './ui';
import { TEAM } from '../data/content';

export default function Team() {
  return (
    <section id="team" className="bg-white py-24 lg:py-32" aria-label="Our team">
      <div className="container-section">
        <SectionHeading
          eyebrow="Our Team"
          title="The People Behind Our Success"
          subtitle="Qualified engineers, managers and a highly skilled workforce committed to building excellence."
        />

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {TEAM.map((member, i) => (
            <FadeIn key={member.name} delay={(i % 4) * 0.1} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-primary-100/70 bg-white shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-lift">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <LazyImage
                    src={member.photo}
                    alt={`Portrait of ${member.name}, ${member.role}`}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-primary-950/70 to-transparent" aria-hidden="true" />
                  <span className="absolute bottom-3 left-4 right-4 rounded-full bg-white/90 px-3 py-1 text-center text-xs font-semibold text-primary-700 backdrop-blur-sm">
                    {member.experience}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-base font-semibold leading-snug">{member.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary-500">{member.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{member.description}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {member.expertise.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full bg-primary-50 px-2.5 py-1 text-[0.7rem] font-medium text-primary-700"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#team"
                    aria-label={`${member.name} on LinkedIn`}
                    className="mt-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-primary-100 text-primary-500 transition-all duration-300 hover:border-primary-500 hover:bg-primary-500 hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
