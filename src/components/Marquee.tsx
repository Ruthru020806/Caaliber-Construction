const ITEMS = [
  'Plan and Estimate',
  'Landscape Design',
  'Interior and Exterior Design',
  'Turnkey Housing Projects',
  'Structural Design & Architecture',
  'Plan Approval',
];

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-white/10 bg-primary-950 py-6" aria-hidden="true">
      <div className="marquee flex w-max gap-12">
        {[...ITEMS, ...ITEMS].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-12 whitespace-nowrap font-heading text-base font-semibold uppercase tracking-[0.2em] text-white/70"
          >
            {item}
            <span className="h-2 w-2 rounded-full bg-accent-500" />
          </span>
        ))}
      </div>
    </div>
  );
}
