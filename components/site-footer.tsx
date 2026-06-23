'use client';

import type { JSX } from 'react';
import { ThemeSwitcher } from '@vercel/geistcn/components/theme-switcher';
import { Link } from '@vercel/geistcn/components/link';
import {
  LogoIconGithub,
  LogoIconLinkedin,
  LogoIconSlack,
} from '@vercel/geistcn-assets/logos';
import { HelixWordmark } from '@/components/logo';

const COLUMNS = [
  {
    heading: 'Product',
    links: [
      { label: 'Platform', href: '#platform' },
      { label: 'Integrations', href: '#integrations' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Changelog', href: '#' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Support', href: '#' },
      { label: 'Operations', href: '#' },
      { label: 'Finance', href: '#' },
      { label: 'Engineering', href: '#' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'Guides', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Security', href: '#' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
];

const SOCIALS = [
  { Logo: LogoIconGithub, label: 'GitHub' },
  { Logo: LogoIconLinkedin, label: 'LinkedIn' },
  { Logo: LogoIconSlack, label: 'Slack community' },
];

export function SiteFooter(): JSX.Element {
  return (
    <footer className="border-t border-[var(--ds-gray-alpha-400)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-14 sm:px-8">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
          <div className="col-span-2 flex flex-col gap-4 sm:col-span-3 lg:col-span-1">
            <HelixWordmark />
            <p className="max-w-xs text-copy-13 text-[var(--ds-gray-700)] text-pretty">
              The AI platform that runs your back office.
            </p>
            <div className="flex items-center gap-4 text-[var(--ds-gray-700)]">
              {SOCIALS.map(({ Logo, label }) => (
                <Link key={label} href="#" aria-label={label}>
                  <Logo
                    height={18}
                    aria-hidden="true"
                    style={{ width: 'auto' }}
                    className="transition-colors hover:text-[var(--ds-gray-1000)]"
                  />
                </Link>
              ))}
            </div>
          </div>

          {COLUMNS.map((column) => (
            <div key={column.heading} className="flex flex-col gap-3">
              <h4 className="text-label-13 text-[var(--ds-gray-900)]">
                {column.heading}
              </h4>
              {column.links.map((link) => (
                <Link key={link.label} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--ds-gray-alpha-400)] pt-6 sm:flex-row sm:items-center">
          <span className="text-copy-13 text-[var(--ds-gray-700)]">
            © {new Date().getFullYear()} Helix Labs, Inc. All rights reserved.
          </span>
          <ThemeSwitcher />
        </div>
      </div>
    </footer>
  );
}
