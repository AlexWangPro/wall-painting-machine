import React from 'react';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function FAQ() {
  const { t } = useTranslation();

  const faqs = [
    {
      q: t('faq.q1', 'How much does it cost to print 1 square meter?'),
      a: t('faq.a1', 'Ink consumption is extremely low, averaging 10-15ml per square meter, resulting in a cost of roughly $0.50 - $1.00 per sqm.')
    },
    {
      q: t('faq.q2', 'What surfaces can the automatic wall painting machine print on?'),
      a: t('faq.a2', 'Our UV ink technology allows printing on almost any vertical surface: brick, concrete, glass, wood, metal, plaster, and tile.')
    },
    {
      q: t('faq.q3', 'How long does the 3D wall painting machine take to set up?'),
      a: t('faq.a3', 'The vertical wall printer operates on a modular track system and can be assembled by one person in less than 15 minutes.')
    },
    {
      q: t('faq.q4', 'What is the maintenance required for the Epson printheads?'),
      a: t('faq.a4', 'The machine features an automatic cleaning system. Routine maintenance involves a daily nozzle check and wiping the capping station to keep the printheads optimal.')
    },
    {
      q: t('faq.q5', 'Is it easy to transport the wall painting robot?'),
      a: t('faq.a5', 'Yes, the vertical rail can be folded or detached, and the track is modular. The entire system fits comfortably in the trunk of a standard SUV or van.')
    }
  ];

  // Generate FAQ Schema (JSON-LD)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <section id="faq" className="py-24 bg-[#161B22] border-t border-white/5">
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            {t('faq.title', 'Frequently Asked Questions')}
          </h2>
          <p className="text-xl text-gray-400">
            {t('faq.subtitle', 'Everything you need to know about the 3D wall painting machine.')}
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <motion.details 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-[#0F1115] border border-white/5 p-6 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
            >
              <summary className="text-base md:text-lg font-bold text-white pl-8 relative list-none outline-none">
                <HelpCircle className="absolute left-0 top-0.5 w-6 h-6 text-blue-500 opacity-80" />
                {faq.q}
              </summary>
              <p className="text-gray-400 leading-relaxed pl-8 pt-4 text-sm">
                {faq.a}
              </p>
            </motion.details>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <a href="/faq" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-lg transition-colors">
            View All 30+ FAQs
          </a>
        </div>
      </div>
    </section>
  );
}
