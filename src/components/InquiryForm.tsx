import React from 'react';
import { useTranslation } from 'react-i18next';
import { Send } from 'lucide-react';

export default function InquiryForm() {
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Normally handle form submission here
    alert("Inquiry received! We will contact you soon.");
  };

  return (
    <section id="contact" className="py-24 bg-[#0F1115] border-t border-white/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-black/40 backdrop-blur-sm rounded-xl p-8 md:p-12 border border-white/10 shadow-2xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
              {t('inquiry.title', 'Request a Quote')}
            </h2>
            <p className="text-lg text-gray-400">
              {t('inquiry.subtitle', 'Fill out the form below to get our latest PDF catalog and detailed pricing.')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">
                  {t('inquiry.name', 'Your Name')}
                </label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white focus:border-blue-500 transition-colors outline-none"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">
                  {t('inquiry.email', 'Your Email')}
                </label>
                <input 
                  type="email" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white focus:border-blue-500 transition-colors outline-none"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">
                {t('inquiry.whatsapp', 'WhatsApp / Phone')}
              </label>
              <input 
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white focus:border-blue-500 transition-colors outline-none"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-2">
                {t('inquiry.message', 'Message / Project Details')}
              </label>
              <textarea 
                rows={4}
                required
                className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-sm text-white focus:border-blue-500 transition-colors outline-none resize-none"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded text-sm uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20"
            >
              <Send className="w-5 h-5" />
              {t('inquiry.submit', 'Send Inquiry')}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
