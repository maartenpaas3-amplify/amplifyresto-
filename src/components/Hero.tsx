import React from 'react';
import { Sparkles, ArrowRight, ShoppingBag, Zap, ShieldCheck } from 'lucide-react';
import { Language, RestaurantConfig } from '../types';
import { TRANSLATIONS } from '../data/presetData';
import heroBgImage from '../assets/amplifyrestohero2.webp';

interface HeroProps {
  currentLang: Language;
  restaurant: RestaurantConfig;
  onOpenDemo: () => void;
  onScrollToPricing: () => void;
  accentColor?: string;
}

export const Hero: React.FC<HeroProps> = ({
  currentLang,
  restaurant,
  onOpenDemo,
  onScrollToPricing,
  accentColor = '#00A859'
}) => {
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'AR';

  return (
    <section 
      className="relative pt-10 sm:pt-16 md:pt-24 pb-10 sm:pb-16 md:pb-24 overflow-hidden bg-[#082545] border-b border-slate-800 w-full max-w-full min-h-[580px] flex flex-col justify-center"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* 1. Atmospheric Edge-to-Edge Photo Background Container with explicit z-index layer */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img 
          src={heroBgImage} 
          alt="Restaurant Ordering System" 
          className="w-full h-full object-cover object-[80%_70%] sm:object-center"
        />
      </div>

      {/* 2. Dark Navy Overlay Gradient (rgba(8, 37, 69, 0.55) top to rgba(8, 37, 69, 0.30) bottom) */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#082545]/55 via-[#082545]/35 to-[#082545]/30 pointer-events-none" />

      {/* Background Subtle Accent Glow */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[320px] sm:w-[600px] h-[350px] opacity-25 blur-[120px] rounded-full pointer-events-none z-10"
        style={{ backgroundColor: accentColor }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-20 w-full">
        
        {/* 4. Eyebrow Badge (Light Green Pill) */}
        <div className="flex items-center justify-center mb-6 sm:mb-8 w-full max-w-full">
          <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold bg-[#00A859]/20 text-[#00E676] border border-[#00A859]/40 backdrop-blur-md shadow-xs transition-transform hover:scale-[1.02] max-w-full">
            <Sparkles size={15} className="animate-spin-slow shrink-0 text-[#00E676]" />
            <span className="text-center">{t.heroBadge}</span>
          </div>
        </div>

        {/* 3. H1 Headline (White Title + Vibrant Accent) */}
        <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-[800] text-white tracking-tight leading-[1.12] max-w-4xl mx-auto mb-5 sm:mb-6">
          {t.heroTitlePrefix}
          <span className="relative inline-block px-1 text-[#00E676]">
            {t.heroTitleAccent}
          </span>
        </h1>

        {/* Subtitle (White / Slate-200) */}
        <div className="max-w-[720px] mx-auto mb-8 sm:mb-10 px-2">
          <p className="text-base sm:text-xl text-slate-200 font-normal leading-relaxed">
            {t.heroSubtitle}
          </p>
        </div>

        {/* 5. Two CTAs Side-by-side */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-10 sm:mb-14">
          
          {/* Primary Button: Green, White text */}
          <button
            onClick={onOpenDemo}
            className="w-full sm:w-auto text-white font-[700] text-base sm:text-lg px-8 py-4 rounded-[16px] shadow-lg flex items-center justify-center gap-3 transition-all hover:opacity-95 hover:shadow-xl active:scale-[0.98] cursor-pointer group"
            style={{ backgroundColor: accentColor }}
          >
            <span>{t.primaryCta}</span>
            <ArrowRight size={20} className={`transition-transform group-hover:translate-x-1 ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
          </button>

          {/* Secondary Button: Ghost button with white border against dark background */}
          <button
            onClick={onScrollToPricing}
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-[700] text-base sm:text-lg px-8 py-4 rounded-[16px] border-2 border-white/80 hover:border-white shadow-xs backdrop-blur-md transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
          >
            <span>{t.secondaryCta}</span>
          </button>

        </div>

        {/* 6. Live Order Notification Cards Row (Horizontal Grid of 3) */}
        <div className="pt-6 border-t border-white/15 max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 text-start">
            
            {/* Card 1 */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white shadow-xl border border-slate-100 text-start hover:shadow-2xl transition-all flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#00A859]/12 text-[#00A859] flex items-center justify-center shrink-0 border border-[#00A859]/25 mt-0.5">
                <ShoppingBag size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-xs sm:text-sm text-[#082545] truncate">{t.heroNotif1Title}</h4>
                <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 font-medium leading-snug">{t.heroNotif1Desc}</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white shadow-xl border border-slate-100 text-start hover:shadow-2xl transition-all flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#00A859]/12 text-[#00A859] flex items-center justify-center shrink-0 border border-[#00A859]/25 mt-0.5">
                <Zap size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-xs sm:text-sm text-[#082545] truncate">{t.heroNotif2Title}</h4>
                <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 font-medium leading-snug">{t.heroNotif2Desc}</p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white shadow-xl border border-slate-100 text-start hover:shadow-2xl transition-all flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#00A859]/12 text-[#00A859] flex items-center justify-center shrink-0 border border-[#00A859]/25 mt-0.5">
                <ShieldCheck size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-xs sm:text-sm text-[#082545] truncate">{t.heroNotif3Title}</h4>
                <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 font-medium leading-snug">{t.heroNotif3Desc}</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
