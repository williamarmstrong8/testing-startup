import type { JSX } from 'react';
import { ButtonLink } from '@vercel/geistcn/components/button-link';
import { IconArrowRight } from '@vercel/geistcn-assets/icons';

export function CallToAction(): JSX.Element {
  return (
    <section
      id="cta"
      className="border-b border-[var(--ds-gray-alpha-400)] scroll-mt-16"
    >
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="relative overflow-hidden rounded-2xl border border-[var(--ds-gray-alpha-400)] bg-[var(--ds-background-200)] px-6 py-16 text-center sm:px-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-[300px] w-[500px] -translate-x-1/2 rounded-full opacity-40 blur-[100px]"
            style={{
              background:
                'radial-gradient(circle, var(--ds-blue-500), transparent 70%)',
            }}
          />
          <div className="relative mx-auto flex max-w-xl flex-col items-center gap-6">
            <h2 className="text-heading-32 text-[var(--ds-gray-1000)] text-balance sm:text-heading-48">
              Put your back office on autopilot
            </h2>
            <p className="text-copy-16 text-[var(--ds-gray-900)] text-pretty sm:text-copy-18">
              See how Helix can automate your highest-volume workflows in a
              30-minute demo tailored to your team.
            </p>
            <div className="flex flex-col items-center gap-3 sm:flex-row">
              <ButtonLink href="#" size="large" suffix={<IconArrowRight />}>
                Book a Demo
              </ButtonLink>
              <ButtonLink href="#" variant="secondary" size="large">
                Start for Free
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
