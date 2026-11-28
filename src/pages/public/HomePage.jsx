import HeroSection from '@/components/landing/HeroSection'
import TrustStrip from '@/components/landing/TrustStrip'
import PlatformSection from '@/components/landing/PlatformSection'
import FeaturesSection from '@/components/landing/FeaturesSection'
import ServicesSection from '@/components/landing/ServicesSection'
import HowItWorksSection from '@/components/landing/HowItWorksSection'
import TestimonialsSection from '@/components/landing/TestimonialsSection'
import PricingSection from '@/components/landing/PricingSection'
import FAQSection from '@/components/landing/FAQSection'
import FinalCtaSection from '@/components/landing/FinalCtaSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <PlatformSection />
      <FeaturesSection />
      <ServicesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <FinalCtaSection />
    </>
  )
}
