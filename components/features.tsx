import type { JSX, ComponentType, SVGProps } from 'react';
import { Card } from '@vercel/geistcn/components/card';
import {
  IconAgents,
  IconWorkflow,
  IconBrain,
  IconShieldCheck,
  IconChartTrendingUp,
  IconConnection,
} from '@vercel/geistcn-assets/icons';

type Feature = {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  span?: boolean;
};

const FEATURES: Feature[] = [
  {
    Icon: IconAgents,
    title: 'Autonomous agents',
    description:
      'Deploy agents that read context, take action across your stack, and escalate to a human only when it matters.',
    span: true,
  },
  {
    Icon: IconBrain,
    title: 'Trained on your data',
    description:
      'Securely connect your knowledge base so every answer reflects your policies, not the public internet.',
  },
  {
    Icon: IconWorkflow,
    title: 'Visual workflow builder',
    description:
      'Compose multi-step automations with branching, approvals, and human-in-the-loop review.',
  },
  {
    Icon: IconChartTrendingUp,
    title: 'Real-time analytics',
    description:
      'Track resolution rates, time saved, and cost per task across every team in one dashboard.',
  },
  {
    Icon: IconConnection,
    title: '200+ integrations',
    description:
      'Native connectors for the tools you already run, plus a typed SDK for everything else.',
  },
  {
    Icon: IconShieldCheck,
    title: 'Enterprise-grade security',
    description:
      'SOC 2 Type II, SSO/SAML, role-based access, and full audit logs out of the box.',
    span: true,
  },
];

export function Features(): JSX.Element {
  return (
    <section
      id="platform"
      className="border-b border-[var(--ds-gray-alpha-400)] scroll-mt-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex max-w-2xl flex-col gap-4">
          <span className="text-label-13 uppercase tracking-wide text-[var(--ds-blue-700)]">
            Platform
          </span>
          <h2 className="text-heading-32 text-[var(--ds-gray-1000)] text-balance sm:text-heading-40">
            Everything you need to put AI to work
          </h2>
          <p className="text-copy-16 text-[var(--ds-gray-900)] text-pretty sm:text-copy-18">
            One platform to build, deploy, and govern AI across your
            organization — without stitching together a dozen point tools.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {FEATURES.map(({ Icon, title, description, span }) => (
            <Card
              key={title}
              className={`flex flex-col gap-4 p-6 ${
                span ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--ds-blue-100)] text-[var(--ds-blue-700)]">
                <Icon />
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-heading-16 text-[var(--ds-gray-1000)]">
                  {title}
                </h3>
                <p className="text-copy-14 text-[var(--ds-gray-900)] text-pretty">
                  {description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
