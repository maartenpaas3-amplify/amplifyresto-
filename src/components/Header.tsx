import React, { useState } from 'react';
import { Globe, ArrowRight, Menu, X, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data/presetData';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenDemo: () => void;
  accentColor?: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  onOpenDemo,
  accentColor = '#00A859'
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'AR';

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-200" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand / Logo */}
          <div className="flex items-center gap-2 sm:gap-3 shrink min-w-0">
            <a href="#" className="flex items-center gap-2 sm:gap-2.5 group min-w-0">
              <img 
                src="https://i.ibb.co/ccr1gcSC/amplifylogo.jpg" 
                alt="Amplify Growth Studio logo" 
                className="w-11 h-11 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-xl object-contain bg-white p-0.5 border border-slate-200/90 shadow-xs transition-transform group-hover:scale-105 shrink-0"
              />
              <div className="flex flex-col min-w-0">
                <span className="text-[12px] min-[390px]:text-[13px] sm:text-[16px] md:text-[17px] font-extrabold text-[#082545] tracking-tight leading-none whitespace-nowrap">
                  Amplify <span style={{ color: accentColor }}>Growth</span> Studio
                </span>
                <span className="inline-flex items-center text-[9px] min-[390px]:text-[10px] sm:text-[11px] font-bold text-slate-500 tracking-wide uppercase mt-1">
                  <span className="bg-slate-100 px-1.5 py-0.5 rounded-md border border-slate-200/60 leading-none">
                    {t.headerSectorTag || 'Restaurants & Cafés'}
                  </span>
                </span>
              </div>
            </a>
          </div>

          {/* Navigation Middle (Desktop) */}
          <nav className="hidden lg:flex items-center space-x-8 gap-8 text-[15px] font-semibold text-[#082545]">
            <a href="#features" className="hover:text-[#00A859] transition-colors">{t.navProducts}</a>
            <a href="#demo" className="hover:text-[#00A859] transition-colors flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#00A859] animate-pulse"></span>
              {t.navDemo}
            </a>
            <a href="#architecture" className="hover:text-[#00A859] transition-colors">{t.navArchitecture}</a>
            <a href="#pricing" className="hover:text-[#00A859] transition-colors">{t.navPricing}</a>
            <a href="#faq" className="hover:text-[#00A859] transition-colors">{t.navFAQ}</a>
          </nav>

          {/* Language Selector + Login / CTA Right (Desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Language Switcher Pill */}
            <div className="flex items-center bg-[#FAFAFA] border border-slate-200 rounded-full p-1 text-xs font-bold text-[#082545]">
              <div className="px-2 text-slate-400 flex items-center gap-1">
                <Globe size={13} />
              </div>
              {(['FR', 'EN', 'AR'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onLanguageChange(lang)}
                  className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                    currentLang === lang
                      ? 'text-white shadow-xs font-extrabold'
                      : 'hover:text-[#00A859] text-slate-600'
                  }`}
                  style={{
                    backgroundColor: currentLang === lang ? accentColor : 'transparent'
                  }}
                >
                  {lang}
                </button>
              ))}
            </div>

            <a
              href="#pricing"
              className="text-sm font-bold text-[#082545] hover:text-[#00A859] px-3 py-2 transition-colors"
            >
              {t.navLogin}
            </a>

            {/* Header Action CTA */}
            <button
              onClick={onOpenDemo}
              className="text-white text-sm font-bold px-5 py-2.5 rounded-2xl flex items-center gap-2 shadow-sm transition-all hover:opacity-95 active:scale-[0.98] cursor-pointer"
              style={{ backgroundColor: accentColor }}
            >
              <span>{t.primaryCta}</span>
              <ArrowRight size={16} className={isRtl ? 'rotate-180' : ''} />
            </button>
          </div>

          {/* Mobile Right Controls: Language Switcher + Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2.5 shrink-0 ml-auto">
            {/* Mobile Language Switcher Pill */}
            <div className="flex items-center bg-[#FAFAFA] border border-slate-200 rounded-full p-0.5 text-[10px] font-bold text-[#082545] shrink-0">
              <div className="pl-1 pr-0.5 text-slate-400 flex items-center">
                <Globe size={10} />
              </div>
              {(['FR', 'EN', 'AR'] as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => onLanguageChange(lang)}
                  className={`px-1.5 py-0.5 rounded-full transition-all cursor-pointer ${
                    currentLang === lang
                      ? 'text-white font-extrabold shadow-2xs'
                      : 'hover:text-[#00A859] text-slate-600'
                  }`}
                  style={{
                    backgroundColor: currentLang === lang ? accentColor : 'transparent'
                  }}
                >
                  {lang}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 sm:p-2 text-[#082545] rounded-xl bg-slate-100 hover:bg-slate-200 shrink-0"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-4 shadow-xl animate-in slide-in-from-top-2">
          {/* Language Selector in Mobile Drawer */}
          <div className="flex justify-center bg-slate-50 border border-slate-200 rounded-full p-1 text-xs font-bold text-[#082545]">
            <Globe size={14} className="self-center mx-2 text-slate-400 shrink-0" />
            {(['FR', 'EN', 'AR'] as Language[]).map((lang) => (
              <button
                key={lang}
                onClick={() => {
                  onLanguageChange(lang);
                  setMobileMenuOpen(false);
                }}
                className={`flex-1 py-1.5 rounded-full text-center transition-all cursor-pointer ${
                  currentLang === lang ? 'bg-[#00A859] text-white font-extrabold shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          <nav className="flex flex-col space-y-1 font-bold text-[#082545]">
            <a 
              href="#features" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-2.5 px-3.5 rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-between"
            >
              <span>{t.navProducts}</span>
            </a>
            <a 
              href="#demo" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-2.5 px-3.5 rounded-xl hover:bg-slate-50 transition-colors flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-[#00A859] animate-pulse"></span>
              <span>{t.navDemo}</span>
            </a>
            <a 
              href="#architecture" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-2.5 px-3.5 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <span>{t.navArchitecture}</span>
            </a>
            <a 
              href="#pricing" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-2.5 px-3.5 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <span>{t.navPricing}</span>
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-2.5 px-3.5 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <span>{t.navFAQ}</span>
            </a>
            <a 
              href="#pricing" 
              onClick={() => setMobileMenuOpen(false)} 
              className="py-2.5 px-3.5 rounded-xl hover:bg-slate-50 transition-colors text-slate-600 border-t border-slate-100 mt-1 pt-3"
            >
              <span>{t.navLogin}</span>
            </a>
          </nav>

          <button
            onClick={() => {
              onOpenDemo();
              setMobileMenuOpen(false);
            }}
            className="w-full text-white font-bold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-md cursor-pointer active:scale-[0.99] transition-all"
            style={{ backgroundColor: accentColor }}
          >
            <span>{t.primaryCta}</span>
            <ArrowRight size={18} className={isRtl ? 'rotate-180' : ''} />
          </button>
        </div>
      )}
    </header>
  );
};
