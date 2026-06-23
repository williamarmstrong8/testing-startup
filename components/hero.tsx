import type { JSX } from 'react';
import { ButtonLink } from '@vercel/geistcn/components/button-link';
import { Badge } from '@vercel/geistcn/components/badge';
import {
  IconArrowRight,
  IconCheckCircleFill,
} from '@vercel/geistcn-assets/icons';

const HIGHLIGHTS = [
  'SOC 2 Type II',
  'Deploys in days',
  'No code required',
];

export function Hero(): JSX.Element {
  return (
    <section className="relative overflow-hidden border-b border-[var(--ds-gray-alpha-400)]">
      {/* Decorative grid + glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_60%,transparent_100%)]"
        style={{
          backgroundImage:
            'linear-gradient(var(--ds-gray-alpha-200) 1px, transparent 1px), linear-gradient(90deg, var(--ds-gray-alpha-200) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[420px] w-[680px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, var(--ds-blue-500), transparent 70%)',
        }}
      />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-7 px-5 py-24 text-center sm:px-8 sm:py-32">
        <Badge variant="blue" size="md">
          <span className="flex items-center gap-1.5">
            <IconCheckCircleFill />
            Now with autonomous agents
          </span>
        </Badge>

        <h1 className="text-heading-40 text-[var(--ds-gray-1000)] text-balance sm:text-heading-64">
          The AI platform that runs your back office
        </h1>

        <p className="max-w-2xl text-copy-16 text-[var(--ds-gray-900)] text-pretty sm:text-copy-18">
          Helix connects to your tools, learns your workflows, and deploys
          AI agents that handle the repetitive work — so your team can focus
          on the decisions that move the business.
        </p>

        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <ButtonLink href="#cta" size="large" suffix={<IconArrowRight />}>
            Book a Demo
          </ButtonLink>
          <ButtonLink href="#platform" variant="secondary" size="large">
            Explore the Platform
          </ButtonLink>
        </div>

        <ul className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {HIGHLIGHTS.map((item) => (
            <li
              key={item}
              className="flex items-center gap-1.5 text-copy-13 text-[var(--ds-gray-700)]"
            >
              <span className="text-[var(--ds-blue-700)]">
                <IconCheckCircleFill />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
