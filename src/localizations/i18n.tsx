import i18n from 'i18next';
import {initReactI18next} from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {I18nManager} from 'react-native';
import RNRestart from 'react-native-restart';

// Import your translations
import {en, hi, ar} from './translations'; // adjust path if needed

const STORE_LANGUAGE_KEY = 'settings.lang';

// Custom language detector plugin using AsyncStorage
const languageDetector = {
  type: 'languageDetector',
  async: true,
  init: () => {},
  detect: async (callback: (lang: string) => void) => {
    try {
      const lang = await AsyncStorage.getItem(STORE_LANGUAGE_KEY);
      callback(lang || 'en'); // default to English if no language is found
    } catch (error) {
      console.log('Language detection error:', error);
      callback('en'); // fallback to English if there's an error
    }
  },
  cacheUserLanguage: async (lang: string) => {
    try {
      await AsyncStorage.setItem(STORE_LANGUAGE_KEY, lang);
    } catch (error) {
      console.log('Language caching error:', error);
    }
  },
};

// Translation resources
const resources = {
  en: {translation: en},
  hi: {translation: hi},
  ar: {translation: ar},
};

// i18n initialization
i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    compatibilityJSON: 'v3',
    interpolation: {
      escapeValue: false,
    },
  });

/**
 * Call this to change language and apply RTL if needed.
 * Triggers app restart if RTL setting changes.
 */
export const changeLanguage = async (lang: 'en' | 'hi' | 'ar') => {
  await i18n.changeLanguage(lang);
  await AsyncStorage.setItem(STORE_LANGUAGE_KEY, lang);

  const isRTL = lang === 'ar'; // Arabic will use RTL, other languages will use LTR
  const currentRTL = I18nManager.isRTL;

  if (isRTL !== currentRTL) {
    I18nManager.allowRTL(isRTL);
    I18nManager.forceRTL(isRTL);
    RNRestart.Restart(); // Restart app to apply RTL/LTR change
  }
};

export default i18n;
