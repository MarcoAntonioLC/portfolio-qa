// =====================================================================
//  DATOS DEL PORTAFOLIO
//  Todo el contenido editable de la web está acá. No hace falta tocar
//  App.jsx para cambiar textos, links, proyectos o conocimientos.
// =====================================================================

export const profile = {
  name: "Marco Antonio Limachi",
  shortName: "Marco",
  role: "QA Analyst · Testing · Automatización con IA",

  // Número de WhatsApp en formato internacional, SOLO dígitos.
  // Ejemplo Argentina: "5491122334455". Si queda vacío, el botón
  // de WhatsApp lleva a LinkedIn.
  whatsapp: "5491134224103",
  whatsappMessage:
    "Hola Marco! Vi tu portafolio y me gustaría hablar con vos.",

  // Email de contacto. Si queda vacío, no se muestra.
  email: "",

  linkedin: "https://www.linkedin.com/in/marco-antonio-limachi/",
  linkedinUser: "marco-antonio-limachi",

  // Opcional: link a tu GitHub. Si queda vacío, no se muestra.
  github: "",

  // CV en PDF: copiá el archivo a /public/cv-marco-limachi.pdf y dejá
  // esta ruta. Si queda vacío, el botón "Descargar CV" no aparece.
  cv: "",

  available: true,
};

export const stats = [
  { value: "3+", label: "años de experiencia" },
  { value: "10+", label: "proyectos y automatizaciones" },
  { value: "∞", label: "aprendizaje continuo", accent: true },
];

export const journey = [
  {
    icon: "search",
    title: "QA Manual",
    text: "Testing funcional y exploratorio, análisis de requerimientos, diseño de casos de prueba y seguimiento de incidencias hasta su cierre.",
  },
  {
    icon: "settings",
    title: "Automatización",
    text: "Scripts y flujos para eliminar tareas repetitivas, validar más rápido y tener evidencia confiable de cada prueba.",
    featured: true,
  },
  {
    icon: "brain",
    title: "IA aplicada",
    text: "IA como apoyo para investigar, generar escenarios de prueba, analizar resultados y construir soluciones frente a nuevos desafíos.",
  },
];

// Conocimientos agrupados. Revisá y ajustá la lista a lo que realmente usás.
export const skills = [
  {
    icon: "check",
    title: "Testing",
    items: [
      "Testing funcional",
      "Testing exploratorio",
      "Pruebas de regresión",
      "Diseño de casos de prueba",
      "Reporte y seguimiento de bugs",
      "Análisis de requerimientos",
    ],
  },
  {
    icon: "code",
    title: "Automatización",
    items: [
      "JavaScript",
      "Puppeteer",
      "Google Apps Script",
      "Validación de links y datos",
      "Reportes automáticos",
    ],
  },
  {
    icon: "plug",
    title: "APIs y datos",
    items: ["Pruebas de APIs", "JSON", "Google Sheets", "Análisis de datos"],
  },
  {
    icon: "brain",
    title: "IA y herramientas",
    items: ["ChatGPT", "Claude", "Prompting para QA", "n8n (aprendiendo)"],
  },
];

export const learning = {
  title: "n8n y agentes de IA",
  text: "Explorando automatizaciones, integraciones y nuevas formas de aplicar IA a problemas reales de testing y operación.",
};

// Proyectos. Cada uno abre un "caso de estudio" con problema, solución y
// resultado. Las imágenes van en /public/images/ (si no existen, se muestra
// una ilustración automática).
export const projects = [
  {
    id: "01",
    title: "Automatización de WhatsApp",
    description:
      "Script para enviar mensajes, leer conversaciones y guardar la información para su análisis.",
    tags: ["JavaScript", "Puppeteer", "WhatsApp Web"],
    image: "images/project-whatsapp.webp",
    fallback: "whatsapp",
    problem:
      "Enviar mensajes y revisar conversaciones a mano llevaba mucho tiempo y la información quedaba dispersa, sin forma simple de analizarla.",
    solution:
      "Desarrollé un script con Puppeteer que automatiza WhatsApp Web: envía mensajes, lee las conversaciones y guarda los datos de forma estructurada.",
    result:
      "Menos trabajo manual, menos errores al copiar información y datos listos para analizar.",
    qa: "Validé distintos escenarios (contactos inexistentes, mensajes largos, sesión caída) para que el script sea confiable.",
  },
  {
    id: "02",
    title: "Sheets → Email Automático",
    description:
      "Automatización que detecta cambios de estado en Google Sheets y envía correos automáticamente.",
    tags: ["Google Apps Script", "Google Sheets", "Email"],
    image: "images/project-sheets.webp",
    fallback: "sheets",
    problem:
      "Cada cambio de estado en una planilla requería avisar por email a mano, con riesgo de olvidos y demoras.",
    solution:
      "Armé un flujo con Google Apps Script que detecta cuándo cambia el estado de un registro y envía el correo correspondiente automáticamente.",
    result:
      "Notificaciones inmediatas y consistentes, sin depender de que alguien se acuerde de enviarlas.",
    qa: "Probé estados inválidos, filas vacías y envíos duplicados para asegurar que cada email salga una sola vez y al destinatario correcto.",
  },
  {
    id: "03",
    title: "Detector de links rotos",
    description:
      "Script que recorre documentos y valida enlaces, identificando links caídos o incorrectos.",
    tags: ["Automatización", "Validación", "Reportes"],
    image: "images/project-links.webp",
    fallback: "links",
    problem:
      "Revisar uno por uno los enlaces de muchos documentos era lento y fácil de pasar por alto.",
    solution:
      "Creé un script que recorre los documentos, valida cada enlace y genera un reporte con los que fallan (404, redirecciones, errores).",
    result:
      "Detección rápida de links caídos y un reporte claro para corregirlos.",
    qa: "Un ejemplo de pensamiento QA aplicado: convertir una verificación manual repetitiva en una prueba automática y repetible.",
  },
];
