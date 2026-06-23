import type { JSX, ComponentType, SVGProps } from 'react';
import { ButtonLink } from '@vercel/geistcn/components/button-link';
import { IconArrowRight } from '@vercel/geistcn-assets/icons';
import {
  LogoIconSlack,
  LogoIconNotion,
  LogoIconGithub,
  LogoIconStripe,
  LogoIconOpenAi,
  LogoIconFigma,
  LogoSentry,
  LogoZapier,
  LogoTwilio,
} from '@vercel/geistcn-assets/logos';

const INTEGRATIONS: {
  Logo: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
}[] = [
  { Logo: LogoIconSlack, label: 'Slack' },
  { Logo: LogoIconNotion, label: 'Notion' },
  { Logo: LogoIconGithub, label: 'GitHub' },
  { Logo: LogoIconStripe, label: 'Stripe' },
  { Logo: LogoIconOpenAi, label: 'OpenAI' },
  { Logo: LogoIconFigma, label: 'Figma' },
  { Logo: LogoSentry, label: 'Sentry' },
  { Logo: LogoZapier, label: 'Zapier' },
  { Logo: LogoTwilio, label: 'Twilio' },
];

export function Integrations(): JSX.Element {
  return (
    <section
      id="integrations"
      className="border-b border-[var(--ds-gray-alpha-400)] scroll-mt-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col items-center gap-5 text-center">
          <span className="text-label-13 uppercase tracking-wide text-[var(--ds-blue-700)]">
            Integrations
          </span>
          <h2 className="text-heading-32 text-[var(--ds-gray-1000)] text-balance sm:text-heading-40">
            Plugs into the tools you already run
          </h2>
          <p className="max-w-xl text-copy-16 text-[var(--ds-gray-900)] text-pretty sm:text-copy-18">
            Helix connects to over 200 systems out of the box. Sync data,
            trigger workflows, and let agents act across your entire stack — no
            glue code required.
          </p>
          <div>
            <ButtonLink
              href="#"
              variant="secondary"
              size="medium"
              suffix={<IconArrowRight />}
            >
              Browse Integrations
            </ButtonLink>
          </div>
        </div>

        <div
          className="relative overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
        >
          <style>{`
            @keyframes horizontalCarousel {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(calc(-100% / 2));
              }
            }

            .carousel-track {
              animation: horizontalCarousel 40s linear infinite;
            }

            .carousel-track:hover {
              animation-play-state: paused;
            }
          `}</style>
          <div className="carousel-track flex w-max flex-row gap-4">
            {/* Original items */}
            {INTEGRATIONS.map(({ Logo, label }) => (
              <div
                key={`original-${label}`}
                className="flex shrink-0 flex-row items-center justify-center gap-3 rounded-xl border border-[var(--ds-gray-alpha-400)] bg-[var(--ds-background-200)] px-6 py-4"
              >
                <Logo
                  height={28}
                  aria-label={label}
                  style={{ width: 'auto', flexShrink: 0 }}
                />
                <span className="text-copy-16 font-semibold text-[var(--ds-gray-900)]">
                  {label}
                </span>
              </div>
            ))}
            {/* Duplicated items for seamless loop */}
            {INTEGRATIONS.map(({ Logo, label }) => (
              <div
                key={`duplicate-${label}`}
                className="flex shrink-0 flex-row items-center justify-center gap-3 rounded-xl border border-[var(--ds-gray-alpha-400)] bg-[var(--ds-background-200)] px-6 py-4"
                aria-hidden="true"
              >
                <Logo
                  height={28}
                  aria-label={label}
                  style={{ width: 'auto', flexShrink: 0 }}
                />
                <span className="text-copy-16 font-semibold text-[var(--ds-gray-900)]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
