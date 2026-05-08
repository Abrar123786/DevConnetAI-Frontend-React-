import HeroSection        from "../components/landing/HeroSection";
import FeaturesSection    from "../components/landing/FeaturesSection";
import TrendingBanner     from "../components/landing/TrendingBanner";
import TestimonialsSection from "../components/landing/TestimonialsSection";
import Footer             from "../components/landing/Footer";

export default function Landing({ setPage }) {
  return (
    <div>
      <HeroSection setPage={setPage} />
      <FeaturesSection />
      <TrendingBanner />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}
