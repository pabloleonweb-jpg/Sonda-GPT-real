/**
 * Single source of truth for the immersive 3D journey.
 *
 * Both the floating HTML cards (ScrollRoom) and the Three.js landmarks
 * (RoomScene) read from this file, so the story, the pacing and the
 * 3D geometry never drift out of sync.
 */

export type Capability = { title: string; description: string };
export type Metric = { value: string; label: string };
export type Testimonial = { quote: string; name: string; role: string; initials: string };
export type PricingPlan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlight: boolean;
};

export type StationKind =
  | "story"
  | "grid"
  | "metric"
  | "logos"
  | "testimonials"
  | "pricing"
  | "contact";

export type Station = {
  id: string;
  /** HTML id placed on an in-flow anchor marker, for nav links like #planes. */
  anchor?: string;
  kicker: string;
  title: string;
  body?: string;
  align: "left" | "right" | "center";
  kind: StationKind;
  /** Relative scroll weight — content-heavy stations get more room to breathe. */
  weight?: number;
  bullets?: string[];
  capabilities?: Capability[];
  metric?: Metric[];
  logos?: string[];
  testimonials?: Testimonial[];
  plans?: PricingPlan[];
  note?: string;
};

export const STATIONS: Station[] = [
  {
    id: "recibe",
    kicker: "01 · Entrada",
    title: "Todo entra en la sala",
    body: "Correo, portal, carpeta compartida o API. Sonda recoge cada factura, albarán y contrato en el instante en que llega.",
    bullets: ["Buzón inteligente", "PDF, foto, escaneo y EDI", "Sin plantillas previas"],
    align: "left",
    kind: "story",
  },
  {
    id: "comprende",
    kicker: "02 · Comprensión",
    title: "Lee y entiende el documento",
    body: "Nuestra IA extrae proveedor, base, impuestos, líneas y condiciones, y las clasifica en tu plan contable con contexto real.",
    bullets: ["Extracción línea a línea", "Clasificación automática", "Multi-idioma y multi-divisa"],
    align: "right",
    kind: "story",
  },
  {
    id: "verifica",
    kicker: "03 · Control",
    title: "Detecta lo que no cuadra",
    body: "Duplicados, precios fuera de contrato, cantidades que no casan con el albarán, IVA incorrecto. Sonda lo marca antes de que se pague.",
    bullets: ["Casación a 3 vías", "Alertas de anomalía", "Trazabilidad completa"],
    align: "left",
    kind: "story",
  },
  {
    id: "capacidades",
    anchor: "flujos",
    kicker: "04 · Capacidades",
    title: "Todo el ciclo documental, resuelto en una sola capa",
    body: "Desde que el documento entra por correo hasta que queda contabilizado y auditable. Sonda se encarga del trabajo repetitivo y tu equipo decide.",
    align: "center",
    kind: "grid",
    weight: 1.4,
    capabilities: [
      {
        title: "Lectura sin plantillas",
        description:
          "Entiende facturas, albaranes, contratos y nóminas en cualquier formato o idioma, sin reglas previas.",
      },
      {
        title: "Revisión y control de cambios",
        description:
          "Compara versiones, cruza importes con pedidos y avisa de duplicados o cláusulas modificadas.",
      },
      {
        title: "Clasificación y archivo",
        description:
          "Cada documento se etiqueta, ordena y archiva con su proveedor, centro de coste y periodo contable.",
      },
      {
        title: "Búsqueda en lenguaje natural",
        description:
          "«¿Cuánto facturó Nordvia el último trimestre?» Pregunta y recibe la respuesta con el documento de origen.",
      },
      {
        title: "Flujos automatizados",
        description:
          "Aprobaciones, avisos y contabilización se disparan solos, con trazabilidad completa de cada paso.",
      },
      {
        title: "Integraciones nativas",
        description:
          "Conecta con tu ERP, gestor documental, correo y herramientas internas mediante conectores o API abierta.",
      },
    ],
  },
  {
    id: "cifras",
    kicker: "05 · Impacto",
    title: "Las cifras de la sala",
    body: "Lo que cambia en los equipos financieros durante el primer trimestre con Sonda.",
    align: "center",
    kind: "metric",
    metric: [
      { value: "98,6%", label: "precisión de extracción" },
      { value: "3,4s", label: "por documento" },
      { value: "-71%", label: "coste por factura" },
      { value: "+140h", label: "liberadas al mes" },
    ],
  },
  {
    id: "copiloto",
    anchor: "copiloto",
    kicker: "06 · Copiloto",
    title: "Un asistente que trabaja dentro de tu empresa",
    body: "El nivel más avanzado de Sonda: un copiloto personal que conoce todos tus documentos, vigila lo que cambia, te avisa de lo importante y mejora con cada interacción.",
    align: "center",
    kind: "grid",
    weight: 1.3,
    note: "«El contrato con Vantek se renueva en 21 días y sube un 8 %. ¿Preparo la comparativa?»",
    capabilities: [
      {
        title: "Conoce toda tu documentación",
        description: "Memoria viva de cada factura, contrato y anexo de tu empresa.",
      },
      {
        title: "Detecta anomalías",
        description: "Avisa de desviaciones, renovaciones y riesgos antes de que ocurran.",
      },
      {
        title: "Recomienda y pregunta",
        description: "Propone mejoras y consulta lo que necesita para decidir mejor.",
      },
      {
        title: "Aprende trabajando",
        description: "Cada corrección de tu equipo afina su criterio para la siguiente vez.",
      },
    ],
  },
  {
    id: "clientes",
    kicker: "07 · Confianza",
    title: "Equipos financieros que ya operan con Sonda",
    align: "center",
    kind: "logos",
    logos: ["Nordvia", "Talento Group", "Aureus", "Vantek", "Meridia", "Kaizen Labs", "Orbita", "Solvex"],
  },
  {
    id: "testimonios",
    kicker: "08 · Testimonios",
    title: "Equipos que dejaron de perseguir documentos",
    body: "Así trabajan las compañías que ya han automatizado su ciclo documental con Sonda.",
    align: "center",
    kind: "testimonials",
    weight: 1.6,
    testimonials: [
      {
        quote:
          "Pasamos de tres días de cierre a media mañana. Sonda detectó duplicados que llevábamos meses arrastrando.",
        name: "Elena Rodrigo",
        role: "Directora Financiera, Nordvia",
        initials: "ER",
      },
      {
        quote:
          "Lo mejor no es que lea las facturas, es que nos avisa de lo que no cuadra antes de que lo veamos nosotros.",
        name: "Marc Puig",
        role: "Controller, Aureus Group",
        initials: "MP",
      },
      {
        quote:
          "El copiloto responde en segundos a preguntas que antes implicaban revisar carpetas enteras. Es otro nivel.",
        name: "Sofía Márquez",
        role: "Head of Operations, Vantek",
        initials: "SM",
      },
    ],
  },
  {
    id: "plan-1",
    anchor: "planes",
    kicker: "09 · Planes",
    title: "Elige cuánto quieres automatizar",
    body: "Precios claros, sin coste por usuario. Cambia de plan cuando tu volumen lo pida.",
    align: "left",
    kind: "pricing",
    weight: 1.15,
    plans: [
      {
        name: "Esencial",
        price: "290 €",
        period: "/mes",
        description: "Para equipos que quieren dejar de teclear facturas.",
        features: [
          "Hasta 1.000 documentos al mes",
          "Lectura y clasificación automática",
          "Extracción de datos y exportación",
          "Búsqueda en lenguaje natural",
          "Soporte por correo",
        ],
        cta: "Empezar",
        highlight: false,
      },
      {
        name: "Empresa",
        price: "790 €",
        period: "/mes",
        description: "Control, validación y automatización de extremo a extremo.",
        features: [
          "Documentos ilimitados",
          "Detección de errores y cambios",
          "Flujos de aprobación personalizados",
          "Integración con ERP y API",
          "Soporte prioritario y onboarding",
        ],
        cta: "Solicitar demo",
        highlight: true,
      },
      {
        name: "Copiloto",
        price: "A medida",
        period: "",
        description: "Tu asistente personal que conoce toda la empresa.",
        features: [
          "Todo lo del plan Empresa",
          "Asistente con memoria documental completa",
          "Detección proactiva de anomalías",
          "Recomendaciones y preguntas contextuales",
          "Aprendizaje continuo y responsable dedicado",
        ],
        cta: "Hablar con ventas",
        highlight: false,
      },
    ],
  },
  {
    id: "plan-2",
    kicker: "09.2 · Segunda parada",
    title: "Empresa",
    body: "Control, validacion y automatizacion de extremo a extremo.",
    align: "right",
    kind: "pricing",
    weight: 1.15,
    plans: [{
      name: "Empresa", price: "790 EUR", period: "/mes", description: "Para equipos que necesitan automatizar el ciclo completo.",
      features: ["Documentos ilimitados", "Deteccion de errores y cambios", "Flujos de aprobacion personalizados", "Integracion con ERP y API", "Soporte prioritario y onboarding"], cta: "Solicitar demo", highlight: true,
    }],
  },
  {
    id: "plan-3",
    kicker: "09.3 · Meta",
    title: "Copiloto",
    body: "La ultima parada: un asistente que conoce toda tu empresa.",
    align: "left",
    kind: "pricing",
    weight: 1.15,
    plans: [{
      name: "Copiloto", price: "A medida", period: "", description: "Tu asistente personal con memoria documental completa.",
      features: ["Todo lo del plan Empresa", "Deteccion proactiva de anomalias", "Recomendaciones contextuales", "Aprendizaje continuo", "Responsable dedicado"], cta: "Hablar con ventas", highlight: false,
    }],
  },
  {
    id: "contacto",
    anchor: "contacto",
    kicker: "10 · Destino",
    title: "Ve Sonda leyendo tus propias facturas",
    body: "Demo de 20 minutos con un caso real de tu empresa. Sin instalación y sin compromiso.",
    bullets: [
      "Puesta en marcha en menos de una semana",
      "Datos alojados en la Unión Europea",
      "Acompañamiento durante todo el despliegue",
    ],
    align: "center",
    kind: "contact",
    weight: 1.9,
  },
];

export type StationRange = Station & {
  start: number;
  span: number;
  mid: number;
  end: number;
};

/**
 * Splits the scroll track into fractional [0,1] ranges, one per station,
 * proportional to each station's `weight` (default 1). `introFraction` is
 * reserved at the start for the hero copy, `totalBudget` is how much of
 * the remaining track is shared across stations (the rest is a landing
 * buffer at the very end).
 */
export function getStationRanges(
  stations: Station[] = STATIONS,
  introFraction = 0.14,
  totalBudget = 0.86,
): StationRange[] {
  const totalWeight = stations.reduce((sum, s) => sum + (s.weight ?? 1), 0);
  let cursor = introFraction;
  return stations.map((s) => {
    const span = ((s.weight ?? 1) / totalWeight) * totalBudget;
    const start = cursor;
    cursor += span;
    return { ...s, start, span, mid: start + span / 2, end: start + span };
  });
}

/** Total vertical scroll track for the pinned room, in viewport heights. */
export const ROOM_HEIGHT_VH = 1750;

/** How far (in 3D world units) the camera travels across the full journey. */
export const ROOM_TRAVEL = 210;
