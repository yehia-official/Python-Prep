
export const i18n = {
  defaultLocale: 'en',
  locales: ['en', 'ar'],
} as const;

export type Locale = (typeof i18n)['locales'][number];

export const isLocale = (value: string): value is Locale =>
  i18n.locales.some((locale) => locale === value);
