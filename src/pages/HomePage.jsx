import { useTranslation } from "react-i18next";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import StickyMobileCta from "../components/common/StickyMobileCta";
import SeoHead from "../components/common/SeoHead";
import FaqJsonLd from "../components/common/FaqJsonLd";
import HeroSection from "../components/home/HeroSection";
import ChurchAiStarSection from "../components/home/ChurchAiStarSection";
import ChurchWalkSection from "../components/home/ChurchWalkSection";
import SocialProofSection from "../components/home/SocialProofSection";
import LiveDemosSection from "../components/home/LiveDemosSection";
import FeatureModulesSection from "../components/home/FeatureModulesSection";
import GrowthSection from "../components/home/GrowthSection";
import HowItWorksSection from "../components/home/HowItWorksSection";
import ProductTourSection from "../components/home/ProductTourSection";
import ValueCalculator from "../components/home/ValueCalculator";
import AiPlansSection from "../components/home/AiPlansSection";
import PricingSection from "../components/home/PricingSection";
import FAQSection from "../components/home/FAQSection";
import CTABanner from "../components/home/CTABanner";

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <>
      <SeoHead
        title={t("seo.home.title")}
        description={t("seo.home.description")}
        path="/"
      />
      <FaqJsonLd />
      <Navbar />
      <main>
        <HeroSection />
        <ChurchAiStarSection />
        <ChurchWalkSection />
        <SocialProofSection />
        <LiveDemosSection />
        <FeatureModulesSection />
        <GrowthSection />
        <HowItWorksSection />
        <ProductTourSection />
        <ValueCalculator />
        <AiPlansSection />
        <PricingSection />
        <FAQSection />
        <CTABanner />
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  );
}
