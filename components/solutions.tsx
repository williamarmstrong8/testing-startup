import type { JSX } from 'react';
import { Card } from '@vercel/geistcn/components/card';
import { Badge } from '@vercel/geistcn/components/badge';
import { IconCheck } from '@vercel/geistcn-assets/icons';

const STEPS = [
  {
    step: '01',
    title: 'Connect your stack',
    description:
      'Link your CRM, helpdesk, data warehouse, and internal tools with one-click connectors. Helix maps your data automatically.',
  },
  {
    step: '02',
    title: 'Design your agents',
    description:
      'Describe the outcome in plain language or compose a workflow visually. Set guardrails, approvals, and escalation paths.',
  },
  {
    step: '03',
    title: 'Deploy and measure',
    description:
      'Ship to production, then watch resolution rates and hours saved climb in real time. Iterate without touching code.',
  },
];

const OUTCOMES = [
  'Cut support response times by 70%',
  'Automate finance and ops reconciliation',
  'Onboard new agents in minutes, not weeks',
  'Keep every action inside your policy guardrails',
];

export function Solutions(): JSX.Element {
  return (
    <section
      id="solutions"
      className="border-b border-[var(--ds-gray-alpha-400)] scroll-mt-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex max-w-2xl flex-col gap-4">
          <span className="text-label-13 uppercase tracking-wide text-[var(--ds-blue-700)]">
            How it works
          </span>
          <h2 className="text-heading-32 text-[var(--ds-gray-1000)] text-balance sm:text-heading-40">
            Live in production in under a week
          </h2>
          <p className="text-copy-16 text-[var(--ds-gray-900)] text-pretty sm:text-copy-18">
            No long implementation cycles. Most teams ship their first
            automation the same week they sign on.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {STEPS.map((item) => (
            <Card key={item.step} className="flex flex-col gap-3 p-6">
              <span className="text-heading-24 font-mono text-[var(--ds-gray-600)]">
                {item.step}
              </span>
              <h3 className="text-heading-16 text-[var(--ds-gray-1000)]">
                {item.title}
              </h3>
              <p className="text-copy-14 text-[var(--ds-gray-900)] text-pretty">
                {item.description}
              </p>
            </Card>
          ))}
        </div>

        <Card className="flex flex-col gap-8 p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex max-w-md flex-col gap-3">
            <Badge variant="purple" size="md">
              Outcomes
            </Badge>
            <h3 className="text-heading-24 text-[var(--ds-gray-1000)] text-balance">
              Measurable impact from day one
            </h3>
            <p className="text-copy-14 text-[var(--ds-gray-900)] text-pretty">
              Teams use Helix to remove the busywork that slows them down and
              redirect that time toward higher-value work.
            </p>
          </div>
          <ul className="flex flex-col gap-3">
            {OUTCOMES.map((outcome) => (
              <li
                key={outcome}
                className="flex items-center gap-3 text-copy-15 text-[var(--ds-gray-1000)]"
              >
                <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[var(--ds-blue-700)] text-[var(--ds-background-100)]">
                  <IconCheck />
                </span>
                {outcome}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </section>
  );
}
