import React from 'react';
import { useTranslation } from 'react-i18next';
import { PaintRoller } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#0F1115] py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <PaintRoller className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg text-white uppercase">Wallprint<span className="text-blue-500">Pro</span></span>
        </div>
        <div className="flex flex-col items-center md:items-end gap-4">
          <div className="flex flex-wrap justify-center gap-6 uppercase text-[10px] tracking-widest text-gray-500">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> SEO Optimized</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span> Schema Ready</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-purple-500 rounded-full"></span> Global CDN</span>
          </div>
          <p className="text-gray-500 text-[10px] uppercase tracking-widest">
            {t('footer.rights', '© 2026 Wall Painting Machine Pro. All rights reserved.')}
          </p>
        </div>
      </div>
    </footer>
  );
}
