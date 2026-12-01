export const locales = ["it", "es", "en"] as const;
export type Locale = (typeof locales)[number];
export type PublicPage =
  | "home"
  | "about"
  | "writings"
  | "writing"
  | "privacy"
  | "terms";
export const languageNames: Record<Locale, string> = {
  it: "Italiano",
  es: "Español",
  en: "English",
};
export const languageTags: Record<Locale, string> = {
  it: "it",
  es: "es-CO",
  en: "en",
};
export const ogLocales: Record<Locale, string> = {
  it: "it_IT",
  es: "es_CO",
  en: "en_GB",
};
const routes: Record<Locale, Record<PublicPage, string>> = {
  it: {
    home: "/",
    about: "/chi-sono",
    writings: "/i-miei-scritti",
    writing: "/scritto",
    privacy: "/privacy-policy",
    terms: "/terms",
  },
  es: {
    home: "/es",
    about: "/es/sobre-mi",
    writings: "/es/mis-escritos",
    writing: "/es/escrito",
    privacy: "/es/privacidad",
    terms: "/es/terminos",
  },
  en: {
    home: "/en",
    about: "/en/about-me",
    writings: "/en/my-writings",
    writing: "/en/writing",
    privacy: "/en/privacy-policy",
    terms: "/en/terms",
  },
};
export function publicPath(locale: Locale, page: PublicPage, id?: string) {
  return (
    routes[locale][page] +
    (page === "writing" && id ? `/${encodeURIComponent(id)}` : "")
  );
}
export function alternatives(
  page: PublicPage,
  available: readonly Locale[] = locales,
  id?: string
) {
  const canonicalPage = page === "about" ? "home" : page;
  return Object.fromEntries([
    ...available.map((locale) => [
      languageTags[locale],
      publicPath(locale, canonicalPage, id),
    ]),
    ...(available.includes("it")
      ? [["x-default", publicPath("it", canonicalPage, id)]]
      : []),
  ]);
}
export const messages = {
  it: {
    home: "HOME",
    writings: "I miei scritti",
    nav: "Navigazione principale",
    language: "Lingua",
    logo: "Logo Il Diario Distorto",
    about: "Chi sono",
    aboutHeading: "Cosa troverai qui",
    portrait: "Ritratto personale",
    pen: "Ritratto Penna",
    goTo: "Vai a",
    categories: {
      Poesia: "Poesia",
      Pensiero: "Pensiero",
      "Racconto breve": "Racconto breve",
    },
    sections: [
      {
        title: "Poesie",
        description: "Emozioni in versi, sussurri dell'anima.",
      },
      {
        title: "Racconti brevi",
        description: "Storie di vita, ordinarie o non.",
      },
      {
        title: "Pensieri",
        description: "Riflessioni sparse, appunti di viaggio.",
      },
    ],
    hero: "Dove finiscono i silenzi, iniziano le parole che ci salvano",
    quote: "Scrivere è dare forma a ciò che altrimenti resterebbe silenzio.",
    heading: "Grovigli di parole",
    type: "Tipo",
    all: "Tutti i tipi",
    title: "Titolo",
    search: "Cerca titolo (min 3 lettere)",
    searchHint: "Digita almeno 3 lettere per avviare la ricerca",
    empty: "Nessuno scritto disponibile.",
    untitled: "Senza titolo",
    missing: "Contenuto non disponibile.",
    missingTranslation: "Questa traduzione non è ancora disponibile.",
    original: "Leggi in italiano",
    notFound: "Pagina non trovata",
    breadcrumb: "Percorso di navigazione",
    privacy: "Privacy Policy",
    terms: "Termini e Condizioni",
    rights: "Tutti i diritti riservati",
    description:
      "Il mio sito personale dove condivido i miei scritti, pensieri e progetti.",
    writingsDescription:
      "Racconti, poesie e riflessioni de Il Diario Distorto.",
    loading: "Sto sfogliando le pagine",
    busy: "Caricamento in corso",
  },
  es: {
    home: "INICIO",
    writings: "Mis escritos",
    nav: "Navegación principal",
    language: "Idioma",
    logo: "Logo de Il Diario Distorto",
    about: "Quién soy",
    aboutHeading: "Qué encontrarás aquí",
    portrait: "Retrato personal",
    pen: "Retrato de una pluma",
    goTo: "Ir a",
    categories: {
      Poesia: "Poesía",
      Pensiero: "Reflexión",
      "Racconto breve": "Relato corto",
    },
    sections: [
      {
        title: "Poemas",
        description: "Emociones en versos, susurros del alma.",
      },
      {
        title: "Relatos cortos",
        description: "Historias de vida, cotidianas o no.",
      },
      {
        title: "Reflexiones",
        description: "Reflexiones dispersas, notas de viaje.",
      },
    ],
    hero: "Donde terminan los silencios, comienzan las palabras que nos salvan",
    quote:
      "Escribir es darle forma a lo que, de otro modo, seguiría siendo silencio.",
    heading: "Enredos de palabras",
    type: "Tipo",
    all: "Todos los tipos",
    title: "Título",
    search: "Buscar título (mín. 3 letras)",
    searchHint: "Escribe al menos 3 letras para iniciar la búsqueda",
    empty: "No hay escritos disponibles.",
    untitled: "Sin título",
    missing: "Contenido no disponible.",
    missingTranslation: "Esta traducción aún no está disponible.",
    original: "Leer en italiano",
    notFound: "Página no encontrada",
    breadcrumb: "Ruta de navegación",
    privacy: "Política de privacidad",
    terms: "Términos y condiciones",
    rights: "Todos los derechos reservados",
    description:
      "Mi sitio personal, donde comparto mis escritos, reflexiones y proyectos.",
    writingsDescription: "Relatos, poemas y reflexiones de Il Diario Distorto.",
    loading: "Estoy pasando las páginas",
    busy: "Cargando",
  },
  en: {
    home: "HOME",
    writings: "My writings",
    nav: "Main navigation",
    language: "Language",
    logo: "Il Diario Distorto logo",
    about: "About me",
    aboutHeading: "What you will find here",
    portrait: "Personal portrait",
    pen: "Portrait of a pen",
    goTo: "Go to",
    categories: {
      Poesia: "Poetry",
      Pensiero: "Reflection",
      "Racconto breve": "Short story",
    },
    sections: [
      {
        title: "Poems",
        description: "Emotions in verse, whispers of the soul.",
      },
      {
        title: "Short stories",
        description: "Stories of life, ordinary or otherwise.",
      },
      {
        title: "Reflections",
        description: "Scattered reflections, notes from the journey.",
      },
    ],
    hero: "Where silence ends, the words that save us begin",
    quote: "Writing is giving shape to what would otherwise remain silence.",
    heading: "Tangles of words",
    type: "Type",
    all: "All types",
    title: "Title",
    search: "Search title (min. 3 letters)",
    searchHint: "Enter at least 3 letters to start searching",
    empty: "No writings available.",
    untitled: "Untitled",
    missing: "Content unavailable.",
    missingTranslation: "This translation is not available yet.",
    original: "Read in Italian",
    notFound: "Page not found",
    breadcrumb: "Breadcrumb",
    privacy: "Privacy Policy",
    terms: "Terms and Conditions",
    rights: "All rights reserved",
    description:
      "My personal website, where I share my writings, reflections and projects.",
    writingsDescription:
      "Stories, poems and reflections from Il Diario Distorto.",
    loading: "Turning the pages",
    busy: "Loading",
  },
};
