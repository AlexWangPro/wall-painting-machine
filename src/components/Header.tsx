import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import LanguageSwitcher from './LanguageSwitcher';
import { PaintRoller } from 'lucide-react';

export default function Header() {
  const { t } = useTranslation();

  return (
    <header className="fixed top-0 w-full z-40 bg-[#161B22]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <PaintRoller className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white uppercase">Wallprint<span className="text-blue-500">Pro</span></span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="/#specs" className="text-sm font-medium text-gray-400 hover:text-blue-400 transition-colors">{t('nav.specs', 'Specifications')}</a>
            <a href="/#roi" className="text-sm font-medium text-gray-400 hover:text-blue-400 transition-colors">{t('nav.roi', 'ROI Calculator')}</a>
            <Link to="/faq" className="text-sm font-medium text-gray-400 hover:text-blue-400 transition-colors">{t('nav.faq', 'FAQ')}</Link>
            <Link to="/guide" className="text-sm font-medium text-blue-500 hover:text-blue-400 transition-colors tracking-widest uppercase">{t('nav.guide', 'Tech Guide')}</Link>
            <a href="/#contact" className="text-sm font-medium text-gray-400 hover:text-blue-400 transition-colors">{t('nav.contact', 'Inquiry')}</a>
          </nav>

          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <a href="#contact" className="hidden sm:inline-flex bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded text-sm font-bold uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20">
              {t('hero.cta', 'Get a Quote')}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
