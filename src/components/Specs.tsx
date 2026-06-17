import React from 'react';
import { useTranslation } from 'react-i18next';
import { Printer, Droplets, Grid3x3, Truck } from 'lucide-react';
import { motion } from 'motion/react';

export default function Specs() {
  const { t } = useTranslation();

  const specs = [
    {
      icon: Printer,
      titleKey: 'specs.printhead',
      descKey: 'specs.printhead_desc',
      defaultTitle: 'Epson Dual Printheads',
      defaultDesc: 'Industrial grade Epson printheads for ultra-high resolution and speed.',
      color: 'text-blue-500'
    },
    {
      icon: Droplets,
      titleKey: 'specs.ink',
      descKey: 'specs.ink_desc',
      defaultTitle: 'Environment-Friendly UV Ink',
      defaultDesc: 'Instant curing UV ink, waterproof, scratch-resistant, fits any material.',
      color: 'text-purple-400'
    },
    {
      icon: Grid3x3,
      titleKey: 'specs.track',
      descKey: 'specs.track_desc',
      defaultTitle: 'Modular Track Design',
      defaultDesc: 'Lightweight, easy to assemble, extending height and width limitlessly.',
      color: 'text-emerald-400'
    },
    {
      icon: Truck,
      titleKey: 'specs.portability',
      descKey: 'specs.portability_desc',
      defaultTitle: 'High Portability',
      defaultDesc: 'Easily fits into the trunk of a standard SUV. Set up by 1 person in 15 mins.',
      color: 'text-amber-400'
    }
  ];

  return (
    <section id="specs" className="py-24 bg-[#0F1115]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            {t('specs.title', 'Hardcore Industrial Specifications')}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t('specs.subtitle', 'Engineered for precision and durability on any vertical surface.')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {specs.map((spec, index) => {
            const Icon = spec.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#161B22] p-8 rounded-xl border border-white/5 hover:bg-white/5 hover:border-white/10 transition-all group"
              >
                <div className={`w-14 h-14 rounded bg-[#0F1115] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${spec.color}`}>
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-3">
                  {t(spec.titleKey, spec.defaultTitle)}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {t(spec.descKey, spec.defaultDesc)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
