import type { JSX } from 'react';

const STATS = [
  { value: '92%', label: 'of tickets resolved without a human' },
  { value: '4.5M', label: 'tasks automated every month' },
  { value: '18 hrs', label: 'saved per employee each week' },
  { value: '6 days', label: 'average time to first deployment' },
];

export function Stats(): JSX.Element {
  return (
    <section className="border-b border-[var(--ds-gray-alpha-400)]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-2">
              <span className="text-heading-40 text-[var(--ds-gray-1000)] sm:text-heading-56">
                {stat.value}
              </span>
              <span className="text-copy-14 text-[var(--ds-gray-700)] text-pretty">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
