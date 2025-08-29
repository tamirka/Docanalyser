
import React from 'react';
import { Language } from '../types';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage, t }) => {
  const langButtonClasses = (lang: Language) =>
    `px-4 py-1 rounded-md text-sm font-medium transition-colors ${
      language === lang
        ? 'bg-indigo-500 text-white'
        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
    }`;

  return (
    <header className="flex-shrink-0 bg-gray-800 shadow-md px-4 py-3 flex items-center justify-between">
      <h1 className="text-xl font-bold text-white tracking-wider">{t('appTitle')}</h1>
      <div className="flex items-center space-x-2 rtl:space-x-reverse">
        <button onClick={() => setLanguage(Language.EN)} className={langButtonClasses(Language.EN)}>
          English
        </button>
        <button onClick={() => setLanguage(Language.AR)} className={langButtonClasses(Language.AR)}>
          العربية
        </button>
      </div>
    </header>
  );
};

export default Header;
