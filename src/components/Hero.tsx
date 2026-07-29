import React from 'react';
import { Sparkles, ArrowRight, CheckCircle2, ShieldCheck, Zap, Coins } from 'lucide-react';
import { Language, RestaurantConfig } from '../types';
import { TRANSLATIONS } from '../data/presetData';

interface HeroProps {
  currentLang: Language;
  restaurant: RestaurantConfig;
  onOpenDemo: () => void;
  onScrollToPricing: () => void;
  accentColor?: string;
}

export const Hero: React.FC<HeroProps> = ({
  currentLang,
  onOpenDemo,
  onScrollToPricing,
  accentColor = '#00A859'
}) => {
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'AR';

  return (
    <section 
      className="relative pt-8 sm:pt-12 md:pt-20 pb-6 sm:pb-16 md:pb-28 overflow-hidden bg-hero-gradient border-b border-slate-100 w-full max-w-full"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Background Subtle Accent Glow */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[320px] sm:w-[600px] h-[350px] opacity-20 blur-[120px] rounded-full pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Generic Pitch Badge */}
        <div className="flex items-center justify-center mb-8 w-full max-w-full">
          <div 
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold shadow-xs transition-transform hover:scale-[1.02] max-w-full"
            style={{ 
              backgroundColor: '#E6F7EF', 
              color: accentColor 
            }}
          >
            <Sparkles size={15} className="animate-spin-slow shrink-0" style={{ color: accentColor }} />
            <span className="text-center">{t.heroBadge}</span>
          </div>
        </div>

        {/* H1 Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-[800] text-[#082545] tracking-tight leading-[1.12] max-w-4xl mx-auto mb-6">
          {t.heroTitlePrefix}
          <span className="relative inline-block px-1" style={{ color: accentColor }}>
            {t.heroTitleAccent}
          </span>
        </h1>

        {/* Subtitle */}
        <div className="max-w-[700px] mx-auto mb-8 sm:mb-10 px-2">
          <p className="text-base sm:text-xl text-[#082545]/80 font-normal leading-relaxed">
            {t.heroSubtitle}
          </p>
        </div>

        {/* Two CTAs Side-by-side */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-14">
          
          {/* Primary Button: groene achtergrond, witte tekst, border-radius 16px, padding 16px 32px, font-weight 700, pijl-icoon rechts */}
          <button
            onClick={onOpenDemo}
            className="w-full sm:w-auto text-white font-[700] text-base sm:text-lg px-8 py-4 rounded-[16px] shadow-lg flex items-center justify-center gap-3 transition-all hover:opacity-95 hover:shadow-xl active:scale-[0.98] cursor-pointer group"
            style={{ backgroundColor: accentColor }}
          >
            <span>{t.primaryCta}</span>
            <ArrowRight size={20} className={`transition-transform group-hover:translate-x-1 ${isRtl ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
          </button>

          {/* Secondary Button: witte achtergrond, navy tekst en rand (1.6px), border-radius 16px, font-weight 700 */}
          <button
            onClick={onScrollToPricing}
            className="w-full sm:w-auto bg-white text-[#082545] font-[700] text-base sm:text-lg px-8 py-4 rounded-[16px] border-[1.6px] border-[#082545] shadow-xs hover:bg-slate-50 transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
          >
            <span>{t.secondaryCta}</span>
          </button>

        </div>

        {/* 4 Social Proof Claims Underneath */}
        <div className="pt-4 sm:pt-6 border-t border-slate-200/60 max-w-5xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 text-center">
            
            <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 p-2 sm:p-3 rounded-xl bg-white/80 sm:bg-white/70 backdrop-blur-xs border border-slate-100 shadow-2xs">
              <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" style={{ color: accentColor }} />
              <span className="text-xs sm:text-sm font-bold text-[#082545]">{t.claim1}</span>
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 p-2 sm:p-3 rounded-xl bg-white/80 sm:bg-white/70 backdrop-blur-xs border border-slate-100 shadow-2xs">
              <Zap className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" style={{ color: accentColor }} />
              <span className="text-xs sm:text-sm font-bold text-[#082545]">{t.claim2}</span>
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 p-2 sm:p-3 rounded-xl bg-white/80 sm:bg-white/70 backdrop-blur-xs border border-slate-100 shadow-2xs">
              <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" style={{ color: accentColor }} />
              <span className="text-xs sm:text-sm font-bold text-[#082545]">{t.claim3}</span>
            </div>

            <div className="flex items-center justify-center gap-1.5 sm:gap-2.5 p-2 sm:p-3 rounded-xl bg-white/80 sm:bg-white/70 backdrop-blur-xs border border-slate-100 shadow-2xs">
              <Coins className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" style={{ color: accentColor }} />
              <span className="text-xs sm:text-sm font-bold text-[#082545]">{t.claim4}</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
