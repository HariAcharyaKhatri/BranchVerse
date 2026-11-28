import { useContext } from 'react';
import { I18nContext, I18nContextType } from './I18nContext';
import { en } from './locales/en';

export const useI18n = (): I18nContextType => {
  const context = useContext(I18nContext);
  if (!context) {
    // Graceful fallback if consumed outside provider
    return {
      language: 'en',
      setLanguage: () => {},
      t: en,
    };
  }
  return context;
};
