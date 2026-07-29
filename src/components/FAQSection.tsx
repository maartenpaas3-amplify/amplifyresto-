import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS, FAQ_ITEMS } from '../data/presetData';

interface FAQSectionProps {
  currentLang: Language;
  accentColor?: string;
}

export const FAQSection: React.FC<FAQSectionProps> = ({
  currentLang,
  accentColor = '#00A859'
}) => {
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'AR';
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-10 sm:py-16 md:py-20 bg-slate-50 border-b border-slate-200/80 scroll-mt-10" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-6 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 bg-[#E6F7EF]" style={{ color: accentColor }}>
            <HelpCircle size={14} />
            <span>
              {currentLang === 'FR' && 'QUESTIONS & RÉPONSES'}
              {currentLang === 'EN' && 'FREQUENTLY ASKED QUESTIONS'}
              {currentLang === 'AR' && 'الأسئلة الشائعة'}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-[800] text-[#082545] tracking-tight mb-4">
            {t.faqTitle}
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const q = item.question[currentLang] || item.question.FR;
            const a = item.answer[currentLang] || item.answer.FR;

            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-5 flex justify-between items-center gap-4 focus:outline-none cursor-pointer hover:bg-slate-50/80"
                >
                  <span className="font-extrabold text-base text-[#082545]">
                    {q}
                  </span>
                  <div 
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform shrink-0 ${
                      isOpen ? 'bg-[#E6F7EF] text-[#00A859] rotate-180' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    <ChevronDown size={18} />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-slate-600 font-normal leading-relaxed border-t border-slate-100 pt-3 animate-in fade-in">
                    {a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Callout */}
        <div className="mt-12 text-center p-6 bg-white rounded-2xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#E6F7EF] text-[#00A859] flex items-center justify-center font-bold">
              <MessageSquare size={20} />
            </div>
            <div>
              <h4 className="font-bold text-[#082545] text-sm">
                {currentLang === 'FR' && 'Vous avez une question spécifique ?'}
                {currentLang === 'EN' && 'Have a specific question?'}
                {currentLang === 'AR' && 'هل لديك سؤال محدد؟'}
              </h4>
              <p className="text-xs text-slate-500">{t.contactSupport}</p>
            </div>
          </div>

          <a
            href={
              currentLang === 'FR'
                ? "https://wa.me/212600000000?text=Bonjour%20Amplify%20Growth%20Studio,%20je%20souhaite%20des%20informations%20sur%20le%20syst%C3%A8me%20de%20commande%20WhatsApp"
                : currentLang === 'AR'
                ? "https://wa.me/212600000000?text=مرحباً%20Amplify%20Growth%20Studio"
                : "https://wa.me/212600000000?text=Hello%20Amplify%20Growth%20Studio,%20I%20would%20like%20more%20information%20about%20the%20WhatsApp%20ordering%20system"
            }
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#00A859] text-white text-xs font-bold px-5 py-2.5 rounded-xl flex items-center gap-2 hover:bg-[#008f4c] transition-all cursor-pointer whitespace-nowrap"
          >
            <MessageSquare size={16} />
            <span>
              {currentLang === 'FR' && 'Discuter sur WhatsApp'}
              {currentLang === 'EN' && 'Chat via WhatsApp Support'}
              {currentLang === 'AR' && 'التواصل عبر دعم واتساب'}
            </span>
          </a>
        </div>

      </div>
    </section>
  );
};
