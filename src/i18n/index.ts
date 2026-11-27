import { en } from './en';
import { es } from './es';

export type { Translations } from './en';

const translations = { en, es } as const;

export type Locale = keyof typeof translations;

export function getTranslations(locale: Locale) {
  return translations[locale];
}

export function getOppositeLocale(locale: Locale): Locale {
  return locale === 'es' ? 'en' : 'es';
}

export function getLocalePath(locale: Locale, path = ''): string {
  if (locale === 'es') return `/es${path || '/'}`;
  return path || '/';
}
