import { useParams } from "react-router-dom";
import { getFeatureBySlug } from "../constants/features";
import FeaturePageLayout from "../components/features/FeaturePageLayout";
import NotFoundPage from "./NotFoundPage";

export default function FeaturePage() {
  const { slug } = useParams();
  const feature = getFeatureBySlug(slug);
  if (!feature) return <NotFoundPage />;
  return <FeaturePageLayout feature={feature} />;
}
