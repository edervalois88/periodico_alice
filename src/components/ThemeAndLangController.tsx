"use client";

import { useLanguage } from '@/context/LanguageContext';

export const ThemeAndLangController = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="btn btn-sm btn-outline border-2 border-neutral font-serif font-bold uppercase tracking-widest hover:bg-neutral hover:text-neutral-content transition-colors"
    >
      {language === 'es' ? 'English' : 'Español'}
    </button>
  );
};
