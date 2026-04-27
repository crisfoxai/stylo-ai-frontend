import { Navbar } from '@/components/landing/navbar';
import { HeroV2 } from '@/components/landing/hero-v2';
import { HowItWorks } from '@/components/landing/how-it-works';
import { TryOnShowcase } from '@/components/landing/tryon-showcase';
import { FeaturesGrid } from '@/components/landing/features-grid';
import { PricingTable } from '@/components/landing/pricing-table';
import { FaqV2 } from '@/components/landing/faq-v2';
import { CtaWaitlist } from '@/components/landing/cta-waitlist';
import { Footer } from '@/components/landing/footer';

export default function LandingPage() {
  return (
    <main className="bg-[#0A0A0A] text-[#F5F5F5]">
      <Navbar />
      <HeroV2 />
      <HowItWorks />
      <TryOnShowcase />
      <FeaturesGrid />
      <PricingTable />
      <FaqV2 />
      <CtaWaitlist />
      <Footer />
    </main>
  );
}
