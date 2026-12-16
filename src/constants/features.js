/**
 * Core product feature pages — optional modules (cells, camps, kids) are
 * not part of the product definition and stay off this list.
 */
export const FEATURE_PAGES = [
  {
    slug: "servicio-en-vivo",
    i18nKey: "liveService",
    image: "/screenshots/dashboard.png",
    secondaryImage: "/screenshots/terminal.png",
    docsSlug: "hoy-servicio",
  },
  {
    slug: "qr-hub",
    i18nKey: "qrHub",
    image: "/screenshots/events-scanner.png",
    secondaryImage: "/screenshots/parking.png",
    docsSlug: "templo-y-operacion",
  },
  {
    slug: "personas",
    i18nKey: "people",
    image: "/screenshots/people.png",
    secondaryImage: "/screenshots/studies.png",
    docsSlug: "personas-y-cuidado",
  },
  {
    slug: "eventos",
    i18nKey: "events",
    image: "/screenshots/events.png",
    secondaryImage: "/screenshots/event-plans.png",
    docsSlug: "eventos-y-acceso",
  },
  {
    slug: "finanzas",
    i18nKey: "finances",
    image: "/screenshots/finances.png",
    secondaryImage: "/screenshots/analytics.png",
    docsSlug: "administracion",
  },
  {
    slug: "asistente-ia",
    i18nKey: "aiAssistant",
    image: "/screenshots/dashboard.png",
    secondaryImage: "/screenshots/layout-builder.png",
    docsSlug: "asistente-ia",
  },
  {
    slug: "media-studio",
    i18nKey: "mediaStudio",
    image: "/screenshots/layout-builder.png",
    secondaryImage: "/screenshots/network-metrics.png",
    docsSlug: "asistente-ia",
  },
];

export function getFeatureBySlug(slug) {
  return FEATURE_PAGES.find((f) => f.slug === slug) || null;
}
