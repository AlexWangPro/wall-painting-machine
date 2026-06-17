import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { Search, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { faqData } from '../data/faqs';

export default function FAQPage() {
  const { i18n } = useTranslation();
  const lang = i18n.language.split('-')[0];
  const [searchQuery, setSearchQuery] = useState('');
  const [openItems, setOpenItems] = useState<string[]>([]);

  // Filter FAQs based on search string
  const filteredData = faqData.map(category => {
    return {
      ...category,
      items: category.items.filter(item => {
        const query = searchQuery.toLowerCase();
        const matchesQuestion = item.question.toLowerCase().includes(query);
        const ans = Array.isArray(item.answer) ? item.answer.join(' ') : item.answer;
        const matchesAnswer = ans.toLowerCase().includes(query);
        return matchesQuestion || matchesAnswer;
      })
    };
  }).filter(category => category.items.length > 0);

  const toggleItem = (question: string) => {
    setOpenItems(prev => 
      prev.includes(question) 
        ? prev.filter(item => item !== question)
        : [...prev, question]
    );
  };

  // Generate SEO JSON-LD
  const allFaqs = faqData.flatMap(c => c.items);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": allFaqs.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": Array.isArray(item.answer) ? item.answer.join(" ") : item.answer
      }
    }))
  };

  return (
    <div className="min-h-screen bg-[#0F1115] text-[#F9FAFB] font-sans selection:bg-blue-500/30">
      <Helmet htmlAttributes={{ lang }}>
        <title>Frequently Asked Questions | DXonJet Wall Printer</title>
        <meta name="description" content="Find answers to all your questions about DXonJet wall printers, UV inks, printing capabilities, pricing, and maintenance." />
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      <Header />

      <main className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto min-h-screen">
        
        {/* Page Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/10 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6 border border-blue-500/20">
            DXonJet Knowledge Base
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about wall printing technology, machine setup, operations, and our global support services.
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto mb-16">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-12 pr-4 py-4 bg-[#161B22] border border-white/10 rounded-xl leading-5 bg-transparent placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-base text-white transition-all shadow-inner"
            placeholder="Search questions or keywords... (e.g. 'ink', 'speed', 'warranty')"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        {/* FAQ Layout */}
        <div className="space-y-16">
          {filteredData.length === 0 ? (
            <div className="text-center py-20 bg-[#161B22]/50 rounded-2xl border border-white/5">
              <Search className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
              <p className="text-gray-400">We couldn't find any answers matching "{searchQuery}". Please try another keyword or contact us directly.</p>
            </div>
          ) : (
            filteredData.map((category, catIdx) => (
              <motion.div 
                key={catIdx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: catIdx * 0.1 }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-8 h-8 rounded bg-blue-600/20 text-blue-400 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">{category.title}</h2>
                  <div className="h-px bg-white/10 flex-grow ml-4"></div>
                </div>
                
                <div className="space-y-3">
                  {category.items.map((item, itemIdx) => {
                    const isOpen = openItems.includes(item.question);
                    return (
                      <div 
                        key={itemIdx} 
                        className={`border rounded-xl transition-all duration-300 ${isOpen ? 'bg-[#161B22] border-blue-500/30 shadow-lg' : 'bg-[#161B22]/60 border-white/5 hover:border-white/20'}`}
                      >
                        <button
                          onClick={() => toggleItem(item.question)}
                          className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
                        >
                          <span className={`font-semibold text-lg pr-8 transition-colors ${isOpen ? 'text-white' : 'text-gray-200'}`}>
                            {item.question}
                          </span>
                          <span className="flex-shrink-0 text-gray-400 bg-[#0F1115] w-8 h-8 flex items-center justify-center rounded-full border border-white/5">
                            {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                          </span>
                        </button>
                        
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="px-6 pb-6 pt-2">
                                <div className="w-full h-px bg-white/5 mb-6"></div>
                                {Array.isArray(item.answer) ? (
                                  <div className="space-y-3 text-gray-400 leading-relaxed">
                                    {item.answer.map((para, pIdx) => (
                                      <p key={pIdx}>{para}</p>
                                    ))}
                                  </div>
                                ) : (
                                  <p className="text-gray-400 leading-relaxed whitespace-pre-wrap">{item.answer}</p>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))
          )}
        </div>

      </main>

      <Footer />
    </div>
  );
}
