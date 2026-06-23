import type { JSX } from 'react';
import {
  LogoRamp,
  LogoNotion,
  LogoDatadog,
  LogoLinear,
  LogoRetool,
  LogoMongoDb,
} from '@vercel/geistcn-assets/logos';

const LOGOS = [
  { Logo: LogoRamp, label: 'Ramp' },
  { Logo: LogoNotion, label: 'Notion' },
  { Logo: LogoDatadog, label: 'Datadog' },
  { Logo: LogoLinear, label: 'Linear' },
  { Logo: LogoRetool, label: 'Retool' },
  { Logo: LogoMongoDb, label: 'MongoDB' },
];

export function LogoCloud(): JSX.Element {
  return (
    <section className="border-b border-[var(--ds-gray-alpha-400)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 py-12 sm:px-8 sm:py-16">
        <p className="text-label-13 uppercase tracking-wide text-[var(--ds-gray-700)]">
          Trusted by operations teams at
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 text-[var(--ds-gray-700)] sm:gap-x-14">
          {LOGOS.map(({ Logo, label }) => (
            <Logo
              key={label}
              height={24}
              aria-label={label}
              style={{ width: 'auto' }}
              className="opacity-70 transition-opacity hover:opacity-100"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
