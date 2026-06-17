import React from 'react';
import { useTranslation } from 'react-i18next';
import { supportedLanguages } from '../i18n';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  return (
    <div className="relative group">
      <button className="flex items-center gap-2 px-3 py-2 text-xs opacity-60 uppercase font-medium text-white hover:opacity-100 transition-colors rounded bg-white/5 border border-white/10 hover:bg-white/10">
        <Globe className="w-3 h-3" />
        <span>{i18n.language.split('-')[0]}</span>
      </button>
      <div className="absolute right-0 mt-2 w-48 bg-[#161B22] border border-white/10 rounded shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
        <div className="py-2">
          {supportedLanguages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => i18n.changeLanguage(lang.code)}
              className={`block w-full text-left px-4 py-2 text-sm transition-colors ${
                i18n.language === lang.code
                  ? 'bg-blue-600/20 text-blue-400 font-bold'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
