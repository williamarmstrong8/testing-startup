import type { JSX } from 'react';
import { Card } from '@vercel/geistcn/components/card';
import { Badge } from '@vercel/geistcn/components/badge';
import { ButtonLink } from '@vercel/geistcn/components/button-link';
import { IconCheck } from '@vercel/geistcn-assets/icons';

type Plan = {
  name: string;
  price: string;
  cadence?: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
  variant?: 'secondary';
};

const PLANS: Plan[] = [
  {
    name: 'Starter',
    price: '$0',
    cadence: '/ month',
    description: 'For small teams piloting their first AI workflows.',
    features: [
      'Up to 3 agents',
      '5,000 tasks / month',
      '10 integrations',
      'Community support',
    ],
    cta: 'Start Free',
    variant: 'secondary',
  },
  {
    name: 'Growth',
    price: '$49',
    cadence: '/ seat / month',
    description: 'For teams scaling automation across departments.',
    features: [
      'Unlimited agents',
      '100,000 tasks / month',
      'All 200+ integrations',
      'Visual workflow builder',
      'Priority support',
    ],
    cta: 'Book a Demo',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For organizations with advanced security and scale needs.',
    features: [
      'Unlimited tasks',
      'SSO / SAML & SCIM',
      'Dedicated environment',
      'Custom data residency',
      '24/7 white-glove support',
    ],
    cta: 'Contact Sales',
    variant: 'secondary',
  },
];

export function Pricing(): JSX.Element {
  return (
    <section
      id="pricing"
      className="border-b border-[var(--ds-gray-alpha-400)] scroll-mt-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex max-w-2xl flex-col gap-4">
          <span className="text-label-13 uppercase tracking-wide text-[var(--ds-blue-700)]">
            Pricing
          </span>
          <h2 className="text-heading-32 text-[var(--ds-gray-1000)] text-balance sm:text-heading-40">
            Pricing that scales with your impact
          </h2>
          <p className="text-copy-16 text-[var(--ds-gray-900)] text-pretty sm:text-copy-18">
            Start free and upgrade as your automations grow. No hidden fees,
            no per-action surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <Card
              key={plan.name}
              className={`flex flex-col gap-6 p-6 ${
                plan.featured
                  ? 'ring-2 ring-[var(--ds-blue-700)]'
                  : ''
              }`}
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-heading-16 text-[var(--ds-gray-1000)]">
                    {plan.name}
                  </h3>
                  {plan.featured ? (
                    <Badge variant="blue" size="sm">
                      Most popular
                    </Badge>
                  ) : null}
                </div>
                <div className="flex items-end gap-1">
                  <span className="text-heading-40 text-[var(--ds-gray-1000)]">
                    {plan.price}
                  </span>
                  {plan.cadence ? (
                    <span className="pb-1.5 text-copy-13 text-[var(--ds-gray-700)]">
                      {plan.cadence}
                    </span>
                  ) : null}
                </div>
                <p className="text-copy-14 text-[var(--ds-gray-900)] text-pretty">
                  {plan.description}
                </p>
              </div>

              <ButtonLink
                href="#cta"
                size="medium"
                variant={plan.variant}
                className="w-full justify-center"
              >
                {plan.cta}
              </ButtonLink>

              <ul className="flex flex-col gap-3 border-t border-[var(--ds-gray-alpha-400)] pt-5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 text-copy-14 text-[var(--ds-gray-1000)]"
                  >
                    <span className="text-[var(--ds-blue-700)]">
                      <IconCheck />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
