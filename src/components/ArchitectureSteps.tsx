import React from 'react';
import { QrCode, Smartphone, MessageSquare, CheckCircle, ArrowRight, Layers, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/presetData';

interface ArchitectureStepsProps {
  currentLang: Language;
  accentColor?: string;
}

export const ArchitectureSteps: React.FC<ArchitectureStepsProps> = ({
  currentLang,
  accentColor = '#00A859'
}) => {
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'AR';

  const steps = [
    {
      number: '01',
      icon: QrCode,
      title: {
        FR: '1. Scan QR ou Lien Instagram',
        EN: '1. QR Scan or Instagram Link',
        AR: '1. مسح الرمز QR أو رابط إنستغرام'
      },
      desc: {
        FR: 'Les clients scannent le code QR de votre établissement (ou de leur table) ou cliquent sur votre lien Instagram / Google Maps.',
        EN: 'Guests scan the QR code at your venue (or on their table) or click your link in bio on Instagram / Google Maps.',
        AR: 'يمسح الزبون كود QR الخاص بالمطعم (أو طاولته) أو يضغط على الرابط في إنستغرام أو خرائط جوجل.'
      }
    },
    {
      number: '02',
      icon: Smartphone,
      title: {
        FR: '2. Menu Digital Interactif',
        EN: '2. Digital Browser Menu',
        AR: '2. المنيو الرقمي التفاعلي'
      },
      desc: {
        FR: 'Le menu s\'ouvre instantanément sans téléchargement d\'application, avec photos et choix multilingues.',
        EN: 'The menu opens instantly without downloading any app, complete with pictures and multi-language support.',
        AR: 'يفتح المنيو فوراً بدون تحميل أي تطبيق، مع الصور واللغات التعددة.'
      }
    },
    {
      number: '03',
      icon: MessageSquare,
      title: {
        FR: '3. Transmission (WhatsApp / Écran Cuisine)',
        EN: '3. Transmission (WhatsApp / Kitchen Screen)',
        AR: '3. إرسال الطلب (واتساب / شاشة المطبخ)'
      },
      desc: {
        FR: 'Un clic génère la commande transmise directement sur WhatsApp, sur votre écran de cuisine (KDS), ou les deux.',
        EN: 'One click transmits the order directly to WhatsApp, your kitchen display screen (KDS), or both.',
        AR: 'ضغطة واحدة ترسل الطلب المنسق إلى واتساب أو إلى شاشة المطبخ (KDS) أو كلاهما.'
      }
    },
    {
      number: '04',
      icon: CheckCircle,
      title: {
        FR: '4. Cuisine & Paiement Direct',
        EN: '4. Kitchen Preparation & Direct Payment',
        AR: '4. تحضير المطبخ والدفع المباشر'
      },
      desc: {
        FR: 'Votre équipe prépare le plat. Vos clients vous paient directement (espèces ou virement), sans aucun intermédiaire.',
        EN: 'Your kitchen prepares the meal. Guests pay you directly (cash or transfer), with zero middleman.',
        AR: 'يقوم المطبخ بالتحضير، ويدفع لك عملاؤك مباشرة (نقداً أو تحويلاً) بدون أي وسيط.'
      }
    }
  ];

  return (
    <section id="architecture" className="py-10 sm:py-16 md:py-20 bg-hero-gradient border-b border-slate-200/80 scroll-mt-10" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 bg-[#E6F7EF]" style={{ color: accentColor }}>
            <Layers size={14} />
            <span>{t.archBadge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-[800] text-[#082545] tracking-tight mb-4">
            {t.archTitle}
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal">
            {t.archSubtitle}
          </p>
        </div>

        {/* 4 Steps Grid: Cards met witte achtergrond, zachte shadow, border-radius 20-24px */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="bg-white p-7 rounded-[24px] shadow-sm border border-slate-200/80 relative flex flex-col justify-between hover:shadow-md transition-all group hover:-translate-y-1"
              >
                <div>
                  
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div 
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-xs group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: accentColor }}
                    >
                      <Icon size={24} />
                    </div>

                    <span className="text-2xl font-[800] text-slate-300 group-hover:text-[#082545] transition-colors">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-lg text-[#082545] mb-2 leading-snug">
                    {step.title[currentLang] || step.title.FR}
                  </h3>

                  <p className="text-xs text-[#082545]/70 leading-relaxed font-normal">
                    {step.desc[currentLang] || step.desc.FR}
                  </p>

                </div>

                {/* Bottom status indicator */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-[#00A859]">
                  <Sparkles size={12} />
                  <span>
                    {currentLang === 'FR' && `Étape ${idx + 1} automatisée`}
                    {currentLang === 'EN' && `Step ${idx + 1} Automated`}
                    {currentLang === 'AR' && `الخطوة ${idx + 1} مؤتمتة`}
                  </span>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};
