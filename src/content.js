export function media(file) {
  return `${import.meta.env.BASE_URL}media/${file}`;
}

export const phoneDisplay = "+1 (203) 274-3776";
export const phoneHref = "tel:+12032743776";
export const whatsappHref = "https://wa.me/12032743776";

export const socials = [
  { id: "facebook", name: "Facebook", handle: "Facebook", href: "https://www.facebook.com/share/p/1F8fvYHVqT/" },
  { id: "whatsapp", name: "WhatsApp", handle: phoneDisplay, href: whatsappHref },
  { id: "instagram", name: "Instagram", handle: "@xaesoccer2025", href: "https://www.instagram.com/xaesoccer2025/" },
  { id: "tiktok", name: "TikTok", handle: "@xaeunitedsoccer2025", href: "https://www.tiktok.com/@xaeunitedsoccer2025" },
];

export const campuses = [
  {
    id: "stamford",
    name: "Stamford",
    fee: 200,
    winterWhere: { en: "Stamford Mall, floor 7", es: "Mall de Stamford, piso 7" },
    outdoorWhere: { en: "Scalzi Park", es: "Scalzi Park" },
    mapsWinter: "https://www.google.com/maps/search/?api=1&query=Stamford+Town+Center+CT",
    mapsOutdoor: "https://www.google.com/maps/search/?api=1&query=Scalzi+Park+Stamford+CT",
    winter: [
      {
        days: { en: "Wednesday and Friday", es: "Miércoles y viernes" },
        time: "6:30–8:00 pm",
      },
    ],
    outdoor: [
      {
        days: { en: "Monday, Wednesday and Friday", es: "Lunes, miércoles y viernes" },
        time: "5:00–6:30 pm",
        who: { en: "Ages 12–18", es: "12 a 18 años" },
      },
      {
        days: { en: "Monday, Wednesday and Friday", es: "Lunes, miércoles y viernes" },
        time: "6:00–7:30 pm",
        who: { en: "Ages 3–11", es: "3 a 11 años" },
      },
    ],
  },
  {
    id: "danbury",
    name: "Danbury",
    fee: 150,
    winterWhere: { en: "Bethel and El Globo", es: "Bethel y El Globo" },
    outdoorWhere: { en: "7 Mountainville Ave", es: "7 Mountainville Ave" },
    mapsWinter: "https://www.google.com/maps/search/?api=1&query=7+Francis+Clarke+Bethel+CT",
    mapsOutdoor: "https://www.google.com/maps/search/?api=1&query=7+Mountainville+Ave+Danbury+CT",
    winter: [
      {
        days: { en: "Thursday", es: "Jueves" },
        time: "5:00–6:00 pm",
        where: { en: "7 Francis Clarke, Bethel", es: "7 Francis Clarke, Bethel" },
      },
      {
        days: { en: "Saturday", es: "Sábado" },
        time: "4:00–6:00 pm",
        where: { en: "El Globo", es: "El Globo" },
      },
    ],
    outdoor: [
      {
        days: { en: "Monday, Thursday and Saturday", es: "Lunes, jueves y sábado" },
        time: "5:00–6:30 pm",
        who: { en: "Ages 12–18", es: "12 a 18 años" },
      },
      {
        days: { en: "Monday, Thursday and Saturday", es: "Lunes, jueves y sábado" },
        time: "6:00–7:30 pm",
        who: { en: "Ages 3–11", es: "3 a 11 años" },
      },
    ],
  },
  {
    id: "bridgeport",
    name: "Bridgeport",
    fee: 150,
    winterWhere: { en: "29 Trefoil Dr, Trumbull", es: "29 Trefoil Dr, Trumbull" },
    outdoorWhere: { en: "265 George St", es: "265 George St" },
    mapsWinter: "https://www.google.com/maps/search/?api=1&query=29+Trefoil+Dr+Trumbull+CT",
    mapsOutdoor: "https://www.google.com/maps/search/?api=1&query=265+George+St+Bridgeport+CT",
    winter: [
      {
        days: { en: "Tuesday and Thursday", es: "Martes y jueves" },
        time: "7:30–8:30 pm",
      },
    ],
    outdoor: [
      {
        days: { en: "Tuesday and Thursday", es: "Martes y jueves" },
        time: "5:00–6:30 pm",
        who: { en: "Ages 12–18", es: "12 a 18 años" },
      },
      {
        days: { en: "Tuesday and Thursday", es: "Martes y jueves" },
        time: "6:00–7:30 pm",
        who: { en: "Ages 3–11", es: "3 a 11 años" },
      },
      {
        days: { en: "Saturday", es: "Sábado" },
        time: "10:00–11:30 am",
      },
    ],
  },
  {
    id: "waterbury",
    name: "Waterbury",
    fee: 150,
    winterWhere: { en: "283 Sylvan Ave", es: "283 Sylvan Ave" },
    outdoorWhere: { en: "Montoe Park", es: "Montoe Park" },
    mapsWinter: "https://www.google.com/maps/search/?api=1&query=283+Sylvan+Ave+Waterbury+CT",
    mapsOutdoor: "https://www.google.com/maps/search/?api=1&query=Montoe+Park+Waterbury+CT",
    winter: [
      {
        days: { en: "Monday", es: "Lunes" },
        time: "7:30–8:30 pm",
      },
      {
        days: { en: "Saturday", es: "Sábado" },
        time: "12:00–2:00 pm",
      },
    ],
    outdoor: [
      {
        days: { en: "Tuesday and Friday", es: "Martes y viernes" },
        time: "5:00–6:30 pm",
        who: { en: "Ages 12–18", es: "12 a 18 años" },
      },
      {
        days: { en: "Tuesday and Friday", es: "Martes y viernes" },
        time: "6:00–7:30 pm",
        who: { en: "Ages 3–11", es: "3 a 11 años" },
      },
      {
        days: { en: "Saturday", es: "Sábado" },
        time: "2:00–3:30 pm",
      },
    ],
  },
];

export const stages = [
  {
    id: "baby",
    ages: "3–5",
    image: media("stage-1.jpg"),
    title: { en: "Baby Soccer", es: "Baby Soccer" },
    kicker: { en: "First steps", es: "Etapa de iniciación" },
    text: {
      en: "Motor development, coordination, balance, recreational games, and the first contacts with the ball.",
      es: "Desarrollo motriz, coordinación, equilibrio, juegos recreativos y primeros contactos con el balón.",
    },
  },
  {
    id: "initiation",
    ages: "6–8",
    image: media("stage-2.jpg"),
    title: { en: "Sports initiation", es: "Iniciación deportiva" },
    kicker: { en: "Discovering soccer", es: "Descubrimiento del fútbol" },
    text: {
      en: "Basic ball mastery, dribbling, passing, coordination, technical games, and the fundamentals of the game.",
      es: "Dominio básico del balón, conducción, pases, coordinación, juegos técnicos y fundamentos del fútbol.",
    },
  },
  {
    id: "fundamental",
    ages: "9–11",
    image: media("stage-3.jpg"),
    title: { en: "Fundamental formation", es: "Formación fundamental" },
    kicker: { en: "Technical construction", es: "Construcción técnica" },
    text: {
      en: "Oriented control, passing, receiving, dribbling, finishing, player profiles, and tactical fundamentals.",
      es: "Control orientado, pase, recepción, conducción, definición, perfiles y fundamentos tácticos.",
    },
  },
  {
    id: "development",
    ages: "12–14",
    image: media("stage-4.jpg"),
    title: { en: "Development and refinement", es: "Desarrollo y perfeccionamiento" },
    kicker: { en: "Competitive development", es: "Desarrollo competitivo" },
    text: {
      en: "Advanced technique, individual and collective tactics, speed, coordinative strength, and decision-making.",
      es: "Técnica avanzada, táctica individual y colectiva, velocidad, fuerza coordinativa y toma de decisiones.",
    },
  },
  {
    id: "performance",
    ages: "15–18",
    image: media("stage-5.jpg"),
    title: { en: "High performance and projection", es: "Alto rendimiento y proyección" },
    kicker: { en: "Preparation for competitive soccer", es: "Preparación para el fútbol competitivo" },
    text: {
      en: "Specialized training, physical preparation, advanced tactics, individual performance, and sporting projection.",
      es: "Entrenamiento especializado, preparación física, táctica avanzada, rendimiento individual y proyección deportiva.",
    },
  },
];

export const plans = [
  {
    id: "plan-a",
    price: 300,
    name: { en: "Plan A", es: "Plan A" },
    points: [
      { en: "1 month of training", es: "1 mes de entrenamiento" },
      { en: "2 full uniforms", es: "2 uniformes completos" },
      { en: "Insurance and tournaments", es: "Seguro y torneos" },
    ],
  },
  {
    id: "plan-b",
    featured: true,
    name: { en: "Plan B", es: "Plan B" },
    prices: { stamford: 600, other: 500 },
    points: [
      { en: "2 full uniforms", es: "2 uniformes completos" },
      { en: "Hoodie and pants", es: "Buso y pantalón" },
      { en: "3 months of training", es: "3 meses de entrenamiento" },
      { en: "Insurance", es: "Seguro" },
      { en: "Tournaments", es: "Torneos" },
    ],
  },
];

export const pillars = [
  {
    title: { en: "Technical", es: "Técnico" },
    text: { en: "Ball mastery and the skills of the game.", es: "Dominio del balón y los fundamentos del juego." },
  },
  {
    title: { en: "Tactical", es: "Táctico" },
    text: { en: "Reading the game and deciding with the team.", es: "Lectura del juego y decisión junto al equipo." },
  },
  {
    title: { en: "Physical", es: "Físico" },
    text: { en: "A body prepared for training and competition.", es: "Un cuerpo preparado para el entrenamiento y la competencia." },
  },
  {
    title: { en: "Mental", es: "Mental" },
    text: { en: "Concentration, character, and confidence.", es: "Concentración, carácter y confianza." },
  },
  {
    title: { en: "Sporting projection", es: "Proyección deportiva" },
    text: { en: "A path toward competitive soccer.", es: "Un camino hacia el fútbol competitivo." },
  },
];

export const practices = [
  {
    title: { en: "Individual evaluations", es: "Evaluaciones individuales" },
    text: { en: "Each player is assessed, and their progress is followed.", es: "Cada jugador se evalúa y su progreso se sigue de cerca." },
  },
  {
    title: { en: "Personalized training", es: "Entrenamientos personalizados" },
    text: { en: "The work is shaped around the player’s needs and goals.", es: "El trabajo se ajusta a las necesidades y los objetivos del jugador." },
  },
  {
    title: { en: "Competitive soccer", es: "Fútbol competitivo" },
    text: { en: "Formation is aimed at players who want to compete.", es: "La formación apunta a quien quiere competir." },
  },
  {
    title: { en: "Starting from zero", es: "Desde cero" },
    text: { en: "Players taking their first steps are welcome.", es: "Quienes dan sus primeros pasos también son bienvenidos." },
  },
];

export const values = [
  {
    title: { en: "Leadership", es: "Liderazgo" },
    text: { en: "Initiative to reach defined goals and to make decisions.", es: "Iniciativa para el logro de metas definidas y toma de decisiones." },
  },
  {
    title: { en: "Teamwork", es: "Trabajo en equipo" },
    text: { en: "Team tactics, shared goals, and fellowship.", es: "Táctica de equipo, definición de objetivos comunes y compañerismo." },
  },
  {
    title: { en: "Effort", es: "Esfuerzo" },
    text: { en: "Perseverance, discipline, and the drive to improve.", es: "Perseverancia, disciplina y superación." },
  },
  {
    title: { en: "Self-control", es: "Autocontrol" },
    text: { en: "Learning to handle emotions and to build confidence.", es: "Enseñanza en el manejo de emociones y confianza." },
  },
  {
    title: { en: "Respect", es: "Respeto" },
    text: { en: "Empathy is the key point.", es: "Empatía, punto clave." },
  },
];

export function planPrice(plan, campusId) {
  if (!plan.prices) return plan.price;
  return campusId === "stamford" ? plan.prices.stamford : plan.prices.other;
}

export const gear = [
  { id: "uniform", image: media("gear-uniform.jpg"), name: { en: "Sky blue uniform", es: "Uniforme celeste" } },
  { id: "hoodie", image: media("gear-hoodie.jpg"), name: { en: "Sky blue hoodie", es: "Buso celeste" } },
  { id: "cap-sky", image: media("gear-cap-sky.jpg"), name: { en: "Sky blue cap", es: "Gorra celeste" } },
  { id: "cap-navy", image: media("gear-cap-navy.jpg"), name: { en: "Navy cap", es: "Gorra azul" } },
  { id: "cap-white", image: media("gear-cap-white.jpg"), name: { en: "White cap", es: "Gorra blanca" } },
  { id: "suit", image: media("gear-suit.jpg"), name: { en: "Training suit", es: "Conjunto de entrenamiento" } },
  { id: "jacket", image: media("gear-jacket.jpg"), name: { en: "3/4 winter jacket", es: "Chaqueta 3/4 de invierno" } },
  { id: "bag", image: media("gear-bag.jpg"), name: { en: "Official backpack", es: "Mochila oficial" } },
  { id: "beanie", image: media("gear-beanie.jpg"), name: { en: "Winter beanie", es: "Gorro de invierno" } },
  { id: "guards", image: media("gear-guards.jpg"), name: { en: "Shin guards", es: "Espinilleras" } },
];

export function categoryForAge(age) {
  const bands = [
    [3, 5, { en: "3–5 years", es: "3 a 5 años" }, { en: "Baby Soccer", es: "Baby Soccer" }],
    [6, 8, { en: "6–8 years", es: "6 a 8 años" }, { en: "Sports initiation", es: "Iniciación deportiva" }],
    [9, 11, { en: "9–11 years", es: "9 a 11 años" }, { en: "Fundamental formation", es: "Formación fundamental" }],
    [12, 14, { en: "12–14 years", es: "12 a 14 años" }, { en: "Development", es: "Desarrollo y perfeccionamiento" }],
    [15, 18, { en: "15–18 years", es: "15 a 18 años" }, { en: "High performance", es: "Alto rendimiento y proyección" }],
  ];
  return bands.find(([min, max]) => age >= min && age <= max) || null;
}

export function ageFromDob(iso) {
  if (!iso) return null;
  const dob = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(dob.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const month = today.getMonth() - dob.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < dob.getDate())) age -= 1;
  return age;
}

export function formatDob(iso, lang) {
  if (!iso) return "";
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return iso;
  return lang === "es" ? `${day}/${month}/${year}` : `${month}/${day}/${year}`;
}

export function money(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
