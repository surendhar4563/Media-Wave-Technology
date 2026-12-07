import { homeContent } from "@/content/home";
import { getOrderedHeroSlides } from "@/lib/mediaDiscovery";
import { HeroSlider } from "@/components/HeroSlider";
import { ServicesOverviewSection } from "@/components/ServicesOverviewSection";
import { WelcomeAboutSection } from "@/components/WelcomeAboutSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { TestimonialCarouselSection } from "@/components/TestimonialCarouselSection";
import { CtaBand } from "@/components/CtaBand";

export default function HomePage() {
  const heroSlides = getOrderedHeroSlides();

  return (
    <>
      {/* 1. First-Screen Hero Carousel (88dvh) */}
      <HeroSlider slides={heroSlides} />

      {/* 2. Smart Business Solutions Overview Grid */}
      <ServicesOverviewSection />

      {/* 3. Welcome to Media Wave Technologies */}
      <WelcomeAboutSection />

      {/* 4. Why Choose Us? */}
      <WhyChooseUsSection />

      {/* 5. Testimonials Carousel */}
      <TestimonialCarouselSection />

      {/* 6. Final Call to Action Band */}
      <div className="bg-mw-white pt-section-sm md:pt-section-lg">
        <CtaBand
          eyebrow={homeContent.ctaBand.eyebrow}
          headline={homeContent.ctaBand.headline}
          description={homeContent.ctaBand.description}
          buttonLabel={homeContent.ctaBand.buttonLabel}
          buttonHref={homeContent.ctaBand.buttonHref}
        />
      </div>
    </>
  );
}
