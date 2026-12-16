/**
 * Public user-guide chapters mirrored from docs/guia-usuario.
 * Raw markdown is also served at /docs/raw/*.md for crawlers.
 */
export const DOC_CHAPTERS = [
  {
    slug: "introduccion",
    file: "00-introduccion.md",
    title: "Introducción",
    summary: "Qué es Kahal Zerem (operación de punta a punta) y cómo leer una tarea.",
  },
  {
    slug: "acceso-cuenta-y-portales",
    file: "01-acceso-cuenta-y-portales.md",
    title: "Acceso, cuenta y portales",
    summary: "Entrar al panel y los enlaces públicos que la gente abre sin cuenta.",
  },
  {
    slug: "hoy-servicio",
    file: "02-hoy-servicio.md",
    title: "Hoy / Servicio",
    summary: "El día del culto: asientos, avisos, parqueo y cierre.",
  },
  {
    slug: "eventos-y-acceso",
    file: "03-eventos-y-acceso.md",
    title: "Eventos y acceso",
    summary: "Reservar un asiento y recibir en la puerta.",
  },
  {
    slug: "personas-y-cuidado",
    file: "04-personas-y-cuidado.md",
    title: "Personas y cuidado",
    summary: "Visitas, miembros, ministerios y turnos.",
  },
  {
    slug: "crecimiento",
    file: "05-crecimiento.md",
    title: "Crecimiento",
    summary: "Módulo opcional de células y acompañamiento — solo si tu iglesia lo usa.",
  },
  {
    slug: "formacion-y-recursos",
    file: "06-formacion-y-recursos.md",
    title: "Formación y recursos",
    summary: "Clases, bautismo, biblioteca, niños y campamentos (según plan).",
  },
  {
    slug: "templo-y-operacion",
    file: "07-templo-y-operacion.md",
    title: "Templo y operación",
    summary: "Dejar listo el edificio y los códigos antes del culto.",
  },
  {
    slug: "administracion",
    file: "08-administracion.md",
    title: "Administración",
    summary: "Dinero, accesos, sedes y la cuenta de la iglesia.",
  },
  {
    slug: "asistente-ia",
    file: "09-asistente-ia.md",
    title: "Asistente de IA",
    summary: "Dock, Studio, confirmaciones y cupo de créditos.",
  },
];

export function getDocBySlug(slug) {
  return DOC_CHAPTERS.find((c) => c.slug === slug) || null;
}
