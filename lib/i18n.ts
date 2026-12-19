import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import bn from '@/json/locales/bn.json';
import en from '@/json/locales/en.json';
import hi from '@/json/locales/hi.json';

export type SupportedLanguage = 'en' | 'hi' | 'bn';

export const LANGUAGE_STORAGE_KEY = 'ema_language';

export const SUPPORTED_LANGUAGES: ReadonlyArray<{
  code: SupportedLanguage;
  label: string;
}> = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'bn', label: 'বাংলা' },
];

export function isSupportedLanguage(value: string | null | undefined): value is SupportedLanguage {
  return value === 'en' || value === 'hi' || value === 'bn';
}

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      en: { translation: en },
      hi: { translation: hi },
      bn: { translation: bn },
    },
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false,
    },
  });
}

export default i18n;
