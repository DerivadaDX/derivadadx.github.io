export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

const prefixes: Record<Locale, string> = {
  es: "",
  en: "/en",
};

export function localizePath(path: string, locale: Locale): string {
  return `${prefixes[locale]}${path}`;
}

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
    newTab: "Se abre en una pestaña nueva.",
    email: "Correo",
    switchTo: "Ver en español",
    ogImageAlt: "Logo de DerivadaDX junto a la descripción del sitio",
  },
  en: {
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
    newTab: "Opens in a new tab.",
    email: "Email",
    switchTo: "View in English",
    ogImageAlt: "DerivadaDX logo next to the site description",
  },
} satisfies Record<Locale, Record<string, string>>;
