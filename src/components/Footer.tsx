import React from 'react';
import { Heart, Globe, MessageSquare, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';

interface FooterProps {
  currentLang: Language;
  accentColor?: string;
}

export const Footer: React.FC<FooterProps> = ({
  currentLang,
  accentColor = '#00A859'
}) => {
  const isFr = currentLang === 'FR';
  const isAr = currentLang === 'AR';

  return (
    <footer className="bg-[#082545] text-white pt-10 sm:pt-16 pb-8 sm:pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src="https://i.ibb.co/ccr1gcSC/amplifylogo.jpg" 
                alt="Amplify Growth Studio logo" 
                className="w-10 h-10 rounded-xl object-contain bg-white p-0.5 border border-slate-700 shadow-sm shrink-0"
              />
              <span className="text-xl font-extrabold tracking-tight">
                Amplify <span style={{ color: accentColor }}>Growth Studio</span>
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              {isFr
                ? 'La plateforme de commande et conversion WhatsApp de référence pour restaurants, cafés et snacks au Maroc. Augmentez votre marge avec 0% de commission.'
                : isAr
                ? 'المنصة الرائدة للطلب المباشر عبر واتساب للمطاعم والمقاهي بالمغرب. زد أرباحك بدون أي عمولة 0%.'
                : 'The leading WhatsApp ordering & conversion engine for restaurants and cafés in Morocco. Increase margins with 0% commission.'}
            </p>

            <div className="flex items-center gap-3 pt-2 text-xs font-bold text-slate-400">
              <span className="flex items-center gap-1"><Globe size={13} /> Morocco / North Africa</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-extrabold text-sm text-white mb-4 uppercase tracking-wider">
              {isFr ? 'Produit & Démo' : isAr ? 'المنتج والعرض' : 'Product & Demo'}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300 font-medium">
              <li><a href="#features" className="hover:text-[#00A859] transition-colors">{isFr ? 'Fonctionnalités' : isAr ? 'المميزات' : 'Features'}</a></li>
              <li><a href="#demo" className="hover:text-[#00A859] transition-colors">{isFr ? 'Démo Interactive' : isAr ? 'العرض الحي' : 'Interactive Demo'}</a></li>
              <li><a href="#architecture" className="hover:text-[#00A859] transition-colors">{isFr ? 'Comment ça marche (4 Étapes)' : isAr ? 'كيف يعمل (4 خطوات)' : 'How it works'}</a></li>
              <li><a href="#pricing" className="hover:text-[#00A859] transition-colors">{isFr ? 'Tarifs & Offres' : isAr ? 'الأسعار والباقات' : 'Pricing & Plans'}</a></li>
              <li><a href="#faq" className="hover:text-[#00A859] transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Direct Support */}
          <div>
            <h4 className="font-extrabold text-sm text-white mb-4 uppercase tracking-wider">
              {isFr ? 'Contact & Support' : isAr ? 'التواصل والدعم' : 'Contact & Support'}
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300 font-medium">
              <li>
                <a 
                  href="https://wa.me/212611053649" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#00A859] font-bold hover:underline"
                >
                  WhatsApp Support: +212 611 05 36 49
                </a>
              </li>
              <li>{isFr ? 'Horaires: Lun - Sam (09:00 - 20:00)' : isAr ? 'أوقات العمل: الإثنين - السبت (09:00 - 20:00)' : 'Hours: Mon - Sat (09:00 - 20:00)'}</li>
              <li>{isFr ? 'Couverture : Maroc (Casablanca, Marrakech, Fès...)' : isAr ? 'التغطية: كامل المغرب (الدار البيضاء، مراكش، فاس...)' : 'Coverage: All Morocco'}</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 font-medium gap-4">
          <p>© {new Date().getFullYear()} Amplify Growth Studio. {isFr ? 'Tous droits réservés.' : isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}</p>
          <div className="flex items-center gap-1">
            <span>{isFr ? 'Conçu avec précision pour les restaurateurs au Maroc' : isAr ? 'مصمم بدقة لمالكي المطاعم بالمغرب' : 'Designed with precision for Moroccan restaurant owners'}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
