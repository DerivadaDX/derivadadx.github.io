export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

/** Prefijo de URL de cada idioma: el idioma por defecto vive en la raíz. */
const prefixes: Record<Locale, string> = {
  es: "",
  en: "/en",
};

/** Convierte una ruta independiente del idioma (por ejemplo `/about/`) en la ruta del idioma indicado. */
export function localizePath(path: string, locale: Locale): string {
  return `${prefixes[locale]}${path}`;
}

/** Valor de `og:locale` de cada idioma. */
export const ogLocales: Record<Locale, string> = {
  es: "es_AR",
  en: "en_US",
};

export const contact = {
  email: "derivadadx@gmail.com",
  github: "https://github.com/DerivadaDX",
  linkedin: "https://www.linkedin.com/in/ivanmfernandez/",
  orcid: "https://orcid.org/0009-0001-2987-5244",
};

export const ui = {
  es: {
    languageName: "Español",
    languageNav: "Idioma",
    theme: "Tema",
    system: "Sistema",
    light: "Claro",
    dark: "Oscuro",
    mainNav: "Navegación principal",
    skipToContent: "Ir al contenido",
    home: "Inicio",
    projects: "Proyectos",
    about: "Sobre mí",
    contact: "Contacto",
    email: "Correo",
    switchTo: "Ver en español",
    ogImageAlt: "Logo de DerivadaDX junto a la descripción del sitio",
  },
  en: {
    languageName: "English",
    languageNav: "Language",
    theme: "Theme",
    system: "System",
    light: "Light",
    dark: "Dark",
    mainNav: "Main navigation",
    skipToContent: "Skip to content",
    home: "Home",
    projects: "Projects",
    about: "About",
    contact: "Contact",
    email: "Email",
    switchTo: "View in English",
    ogImageAlt: "DerivadaDX logo next to the site description",
  },
} satisfies Record<Locale, Record<string, string>>;
