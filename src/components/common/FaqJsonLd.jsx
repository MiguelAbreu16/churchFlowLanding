import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const FAQ_KEYS = [
  "trial",
  "paypal",
  "email",
  "plans",
  "limits",
  "cancel",
  "languages",
  "mediaStudio",
  "camps",
  "kids",
  "reino",
  "apostol",
];

/** Injects FAQPage JSON-LD for search / AI citation. */
export default function FaqJsonLd() {
  const { t } = useTranslation();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_KEYS.map((key) => ({
      "@type": "Question",
      name: t(`faq.items.${key}.q`),
      acceptedAnswer: {
        "@type": "Answer",
        text: t(`faq.items.${key}.a`),
      },
    })),
  };

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
}
