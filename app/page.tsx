import type { JSX } from 'react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Hero } from '@/components/hero';
import { LogoCloud } from '@/components/logo-cloud';
import { Features } from '@/components/features';
import { Stats } from '@/components/stats';
import { Solutions } from '@/components/solutions';
import { Integrations } from '@/components/integrations';
import { Testimonial } from '@/components/testimonial';
import { Pricing } from '@/components/pricing';
import { CallToAction } from '@/components/cta';

export default function Page(): JSX.Element {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <LogoCloud />
        <Features />
        <Stats />
        <Solutions />
        <Integrations />
        <Testimonial />
        <Pricing />
        <CallToAction />
      </main>
      <SiteFooter />
    </div>
  );
}
