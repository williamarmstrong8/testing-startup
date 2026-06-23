'use client';

import type { JSX } from 'react';
import { useState } from 'react';
import { Button } from '@vercel/geistcn/components/button';
import { ButtonLink } from '@vercel/geistcn/components/button-link';
import { Link } from '@vercel/geistcn/components/link';
import { IconMenu, IconCross } from '@vercel/geistcn-assets/icons';
import { HelixWordmark } from '@/components/logo';

const NAV_LINKS = [
  { label: 'Platform', href: '#platform' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Integrations', href: '#integrations' },
  { label: 'Pricing', href: '#pricing' },
];

export function SiteHeader(): JSX.Element {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-[var(--ds-gray-alpha-400)] bg-[var(--ds-background-100)]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <div className="flex items-center gap-8">
          <Link href="#" className="flex items-center">
            <HelixWordmark />
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-copy-14 text-[var(--ds-gray-900)] transition-colors hover:text-[var(--ds-gray-1000)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ButtonLink href="#" variant="tertiary" size="small">
            Sign In
          </ButtonLink>
          <ButtonLink href="#cta" size="small">
            Book a Demo
          </ButtonLink>
        </div>

        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-9 w-9 items-center justify-center rounded-md text-[var(--ds-gray-1000)] md:hidden"
        >
          {open ? <IconCross /> : <IconMenu />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-[var(--ds-gray-alpha-400)] bg-[var(--ds-background-100)] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-copy-15 text-[var(--ds-gray-900)]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <ButtonLink href="#" variant="secondary" size="small">
                Sign In
              </ButtonLink>
              <ButtonLink href="#cta" size="small">
                Book a Demo
              </ButtonLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
