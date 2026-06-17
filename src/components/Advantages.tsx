import React from 'react';
import { useTranslation } from 'react-i18next';
import { Layers, Globe, Headset } from 'lucide-react';
import { motion } from 'motion/react';

export default function Advantages() {
  const { t } = useTranslation();

  const advantages = [
    {
      icon: Layers,
      titleKey: 'advantages.rd_title',
      descKey: 'advantages.rd_desc',
      defaultTitle: 'In-House Proprietary R&D',
      defaultDesc: 'We develop our own PCB motherboards and wall printer software, ensuring maximal stability, rapid updates, and zero third-party dependency for over 10 years.'
    },
    {
      icon: Globe,
      titleKey: 'advantages.market_title',
      descKey: 'advantages.market_desc',
      defaultTitle: '600+ Global Deployments',
      defaultDesc: 'Join a thriving network of over 600 established partners worldwide who power their businesses with our wall printing equipment.'
    },
    {
      icon: Headset,
      titleKey: 'advantages.support_title',
      descKey: 'advantages.support_desc',
      defaultTitle: 'Premium Global Support',
      defaultDesc: '1-year warranty with free DHL/FedEx replacement parts. Direct access to fluent English-speaking engineers via instant video calls.'
    }
  ];

  return (
    <section id="advantages" className="py-24 bg-[#0F1115] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            {t('advantages.title', 'Global Manufacturing Strength')}
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            {t('advantages.subtitle', 'Built for long-term operational success and backed by world-class engineering support.')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {advantages.map((adv, index) => {
            const Icon = adv.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                className="relative bg-[#161B22] p-8 md:p-10 rounded-2xl border border-white/10 text-center flex flex-col items-center hover:-translate-y-2 transition-transform duration-300 shadow-2xl"
              >
                <div className="w-16 h-16 rounded-full bg-[#0F1115] border border-white/10 flex items-center justify-center mb-6 shadow-inner text-white">
                  <Icon className="w-8 h-8 opacity-80" />
                </div>
                <h3 className="text-lg font-bold text-white mb-4">
                  {t(adv.titleKey, adv.defaultTitle)}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {t(adv.descKey, adv.defaultDesc)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
