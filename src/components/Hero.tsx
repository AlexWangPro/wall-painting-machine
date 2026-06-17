import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ArrowRight, PlayCircle } from 'lucide-react';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-[#161B22] to-[#0F1115] border-b border-white/10">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#161B22]/50 via-[#0F1115]/80 to-[#0F1115]"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-2 py-1 rounded bg-blue-600/20 text-blue-400 text-[10px] font-bold uppercase tracking-wider mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            2026 Next-Gen Wall Printer
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-8">
            {t('hero.title', 'Industrial Automatic Wall Painting Machine')}
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-10">
            {t('hero.subtitle', 'Global leading guide and technical analysis center for vertical wall painting machines and 3D wall printers.')}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#contact" className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded text-sm uppercase tracking-widest font-bold transition-all shadow-lg shadow-blue-600/20">
              {t('hero.cta', 'Get a Quote')}
              <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#roi" className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded text-sm uppercase tracking-widest font-bold transition-all">
              <PlayCircle className="w-5 h-5 text-blue-400" />
              {t('hero.secondary_cta', 'Calculate ROI')}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
