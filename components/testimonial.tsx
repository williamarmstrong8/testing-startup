import type { JSX } from 'react';
import { Avatar } from '@vercel/geistcn/components/avatar';

export function Testimonial(): JSX.Element {
  return (
    <section className="border-b border-[var(--ds-gray-alpha-400)]">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 px-5 py-20 text-center sm:px-8 sm:py-28">
        <blockquote className="text-heading-24 text-[var(--ds-gray-1000)] text-balance sm:text-heading-32">
          &ldquo;Helix replaced four internal tools and a dozen brittle scripts.
          Our ops team now ships automations in an afternoon that used to take a
          full quarter.&rdquo;
        </blockquote>
        <div className="flex items-center gap-3">
          <Avatar name="Dana Whitfield" size={44} />
          <div className="flex flex-col text-left">
            <span className="text-copy-15 text-[var(--ds-gray-1000)]">
              Dana Whitfield
            </span>
            <span className="text-copy-13 text-[var(--ds-gray-700)]">
              VP of Operations, Ramp
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
