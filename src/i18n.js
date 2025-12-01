import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import translationBR from './locales/br/translation.json';
import translationCH from './locales/ch/translation.json';
import translationCO from './locales/co/translation.json';
import translationEN from './locales/en/translation.json';
import translationES from './locales/es/translation.json';
import translationFR from './locales/fr/translation.json';
import translationIT from './locales/it/translation.json';
import translationJP from './locales/jap/translation.json';
import translationRU from './locales/ru/translation.json';


const resources = {
  br: {
    translation: translationBR
  },
  ch: {
    translation: translationCH
  },
  co: {
    translation: translationCO
  },
  en: {
    translation: translationEN
  },
  es: {
    translation: translationES
  },
  fr: {
    translation: translationFR
  },
  it: {
    translation: translationIT
  },
  jp: {
    translation: translationJP
  },
  ru: {
    translation: translationRU
  }
};

i18n
  .use(initReactI18next) 
  .init({
    resources,
    lng: "en", 
    fallbackLng: "en", 

    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
