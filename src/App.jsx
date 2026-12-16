import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/common/ScrollToTop";
import useLandingVisitTracker from "./hooks/useLandingVisitTracker";
import HomePage from "./pages/HomePage";
import PricingPage from "./pages/PricingPage";
import RegisterPage from "./pages/RegisterPage";
import SuccessPage from "./pages/SuccessPage";
import TermsPage from "./pages/TermsPage";
import PrivacyPage from "./pages/PrivacyPage";
import NotFoundPage from "./pages/NotFoundPage";
import ContactPage from "./pages/ContactPage";
import FeaturesIndexPage from "./pages/FeaturesIndexPage";
import FeaturePage from "./pages/FeaturePage";
import DocsIndexPage from "./pages/DocsIndexPage";
import DocsChapterPage from "./pages/DocsChapterPage";
import ComparePage from "./pages/ComparePage";

export default function App() {
  useLandingVisitTracker();

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/success" element={<SuccessPage />} />
        <Route path="/legal/terminos" element={<TermsPage />} />
        <Route path="/legal/privacidad" element={<PrivacyPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="/features" element={<FeaturesIndexPage />} />
        <Route path="/features/:slug" element={<FeaturePage />} />
        <Route path="/docs" element={<DocsIndexPage />} />
        <Route path="/docs/:slug" element={<DocsChapterPage />} />
        <Route path="/comparar" element={<ComparePage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
