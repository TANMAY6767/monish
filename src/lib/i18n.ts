export type Language = 'en' | 'de';

export const translations = {
  en: () => import('../../public/locales/en/common.json').then(m => m.default),
  de: () => import('../../public/locales/de/common.json').then(m => m.default),
};
