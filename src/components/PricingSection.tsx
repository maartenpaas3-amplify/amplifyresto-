import React, { useState } from 'react';
import { Check, Zap, Sparkles, ArrowRight, Plus, ShieldCheck, Layers, ChevronDown, ChevronUp } from 'lucide-react';
import { Language, RestaurantConfig } from '../types';
import { TRANSLATIONS } from '../data/presetData';

interface PricingSectionProps {
  currentLang: Language;
  restaurant: RestaurantConfig;
  onOpenDemo: () => void;
  accentColor?: string;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  currentLang,
  restaurant,
  onOpenDemo,
  accentColor = '#00A859'
}) => {
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'AR';

  // Interactive Package Configurator State
  const [includeWhatsapp, setIncludeWhatsapp] = useState(true);
  const [includeScreen, setIncludeScreen] = useState(false);
  const [includeMultiStation, setIncludeMultiStation] = useState(false);
  const [includeTableQr, setIncludeTableQr] = useState(false);

  // Expanded Accordion details state for add-ons
  const [expandedAddons, setExpandedAddons] = useState<Record<string, boolean>>({});

  const toggleExpand = (addonId: string) => {
    setExpandedAddons(prev => ({ ...prev, [addonId]: !prev[addonId] }));
  };

  // Toggle handlers
  const toggleScreen = () => {
    if (includeScreen) {
      setIncludeScreen(false);
      setIncludeMultiStation(false);
    } else {
      setIncludeScreen(true);
    }
  };

  const toggleMultiStation = () => {
    if (!includeScreen) {
      setIncludeScreen(true);
      setIncludeMultiStation(true);
    } else {
      setIncludeMultiStation(!includeMultiStation);
    }
  };

  // Calculate totals
  const setupBase = 500;
  const whatsappAddon = includeWhatsapp ? 150 : 0;
  const screenAddon = includeScreen ? 150 : 0;
  const multiStationAddon = (includeScreen && includeMultiStation) ? 150 : 0;
  const tableQrAddon = includeTableQr ? 150 : 0;
  const totalSetup = setupBase + whatsappAddon + screenAddon + multiStationAddon + tableQrAddon;

  const addonsCount = (includeWhatsapp ? 1 : 0) + (includeScreen ? 1 : 0) + ((includeScreen && includeMultiStation) ? 1 : 0) + (includeTableQr ? 1 : 0);
  const monthlyFee = addonsCount === 0 ? 0 : addonsCount === 1 ? 100 : 150;

  // Localized texts
  const isFr = currentLang === 'FR';
  const isAr = currentLang === 'AR';

  const texts = {
    badge: isFr ? 'TARIFICATION CLAIRE & MODULAIRE' : isAr ? 'أسعار واضحة وموديل مرن' : 'TRANSPARENT MODULAR PRICING',
    title: isFr ? 'Offres & Tarifs - HORECA Maroc' : isAr ? 'العروض والأسعار - المطاعم بالمغرب' : 'Plans & Pricing - Morocco',
    subtitle: isFr ? '500 DH une seule fois pour votre site de base. Ajoutez uniquement les modules dont vous avez besoin.' : isAr ? '500 درهم لمرة واحدة لموقعك الأساسي. أضف فقط الخدمات التي تحتاجها.' : '500 DH one-time for your base site. Add only the modules you need.',
    builderTitle: isFr ? '🧮 Configurez votre pack sur-mesure' : isAr ? '🧮 صمم باقتك حسب احتياجك' : '🧮 Build Your Custom Package',
    baseTitle: isFr ? 'Site Web Landing Page (De base)' : isAr ? 'موقع تعريفي أساسي' : 'Base Website (Landing page)',
    baseDesc: isFr ? 'Site professionnel optimisé pour restaurant sans système de commande.' : isAr ? 'موقع احترافي للمطعم بدون نظام طلبات.' : 'Professional restaurant landing page without ordering engine.',
    basePrice: '500 DH',
    baseOneTime: isFr ? 'une seule fois' : isAr ? 'لمرة واحدة' : 'one-time',
    catChannels: isFr ? 'Canaux de Commande' : isAr ? 'قنوات الطلب' : 'Order Channels',
    catQrTables: isFr ? 'QR & Tables' : isAr ? 'الرمز QR والطاولات' : 'QR & Tables',
    addonWhatsappTitle: isFr ? 'Add-on : Commande WhatsApp' : isAr ? 'إضافة: الطلب عبر واتساب' : 'Add-on: WhatsApp Ordering',
    addonWhatsappDesc: isFr ? 'Menu QR-code digital interactif et envoi automatisé des commandes sur votre WhatsApp.' : isAr ? 'منيو رقمي بالرمز QR وإرسال الطلبات مباشرة لواتساب.' : 'Interactive QR digital menu with structured order dispatching to WhatsApp.',
    addonScreenTitle: isFr ? 'Add-on : Écran de Commande Centralisé' : isAr ? 'إضافة: شاشة الطلبات المركزية' : 'Add-on: Central Order Screen',
    addonScreenDesc: isFr ? 'Tableau de bord en direct pour recevoir les commandes, à installer où vous voulez : cuisine, comptoir, ou bar.' : isAr ? 'لوحة تحكم مباشرة لاستقبال الطلبات، يمكن تثبيتها أينما تريد: المطبخ، الصندوق، أو البار.' : 'Live order dashboard to receive orders wherever you need it: kitchen, counter, or bar.',
    addonMultiTitle: isFr ? 'Add-on : Diffusion Multi-Postes' : isAr ? 'إضافة: البث متعدد النقاط' : 'Add-on: Multi-Station Distribution',
    addonMultiDesc: isFr ? 'Envoyez les commandes simultanément vers plusieurs points : cuisine, caisse, et téléphones du personnel.' : isAr ? 'إرسال الطلبات بنفس الوقت إلى عدة نقاط: المطبخ، الصندوق، وهواتف طاقم العمل.' : 'Send orders simultaneously to multiple points: kitchen, register, and staff phones.',
    addonTableQrTitle: isFr ? 'Add-on : QR Codes par Table' : isAr ? 'إضافة: رموز QR لكل طاولة' : 'Add-on: Table-Specific QR Codes',
    addonTableQrDesc: isFr ? 'Générez un QR code unique pour chaque table de votre établissement (12, 15, 20 tables ou plus), lié automatiquement au numéro de table dans chaque commande.' : isAr ? 'أنشئ رمز QR فريد لكل طاولة في مطعمك (12، 15، 20 طاولة أو أكثر)، مرتبط تلقائياً برقم الطاولة في كل طلب.' : 'Generate a unique QR code for each table in your restaurant (12, 15, 20 tables or more), automatically linked to the table number in every order.',
    addonPrice: '+150 DH',
    addonOneTime: isFr ? 'une seule fois' : isAr ? 'لمرة واحدة' : 'one-time',
    totalSetupLabel: isFr ? 'Frais de création (1 seule fois) :' : isAr ? 'مصاريف الإنشاء (مرة واحدة):' : 'Creation & Setup (One-time):',
    monthlyLabel: isFr ? 'Abonnement / Service (Mensuel) :' : isAr ? 'الاشتراك والصيانة (شهرياً):' : 'Monthly Maintenance:',
    monthlyRule0: isFr ? '0 DH / mois (Aucun add-on actif)' : isAr ? '0 درهم / شهر (بدون إضافات)' : '0 DH / month (No active add-ons)',
    monthlyRule1: isFr ? '100 DH / mois (1 add-on actif)' : isAr ? '100 درهم / شهر (إضافة واحدة)' : '100 DH / month (1 active add-on)',
    monthlyRule2: isFr ? '150 DH / mois (2+ add-ons actifs)' : isAr ? '150 درهم / شهر (إضافتان أو أكثر)' : '150 DH / month (2+ active add-ons)',
    ctaText: isFr ? 'Commander via WhatsApp' : isAr ? 'الطلب عبر واتساب' : 'Order via WhatsApp',
  };

  const whatsappLink = `https://wa.me/212611053649?text=${encodeURIComponent(
    `Bonjour Amplify Growth Studio, je souhaite commander la formule : Setup ${totalSetup} DH (une seule fois) + Abonnement ${monthlyFee} DH/mois. Add-ons inclus: WhatsApp: ${includeWhatsapp ? 'Oui' : 'Non'}, Écran Centralisé: ${includeScreen ? 'Oui' : 'Non'}, Diffusion Multi-Postes: ${(includeScreen && includeMultiStation) ? 'Oui' : 'Non'}, QR Codes par Table: ${includeTableQr ? 'Oui' : 'Non'}`
  )}`;

  return (
    <section id="pricing" className="py-10 sm:py-16 md:py-20 bg-white border-b border-slate-100 scroll-mt-10" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 bg-[#E6F7EF]" style={{ color: accentColor }}>
            <Zap size={14} />
            <span>{texts.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-[800] text-[#082545] tracking-tight mb-4">
            {t.pricingTitle}
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal">
            {texts.subtitle}
          </p>
        </div>

        {/* 1. Interactive Custom Package Configurator */}
        <div className="bg-[#FAFAFA] border-2 border-slate-200/90 rounded-[32px] p-6 sm:p-10 mb-8 sm:mb-16 shadow-lg">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200">
            <div>
              <span className="text-xs font-extrabold tracking-widest uppercase text-[#00A859]">
                {isFr ? 'CRÉEZ VOTRE OFFRE' : isAr ? 'صمم باقتك' : 'BUILD YOUR PACKAGE'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-[800] text-[#082545] mt-1">
                {texts.builderTitle}
              </h3>
            </div>

            <div className="bg-white px-5 py-3 rounded-2xl border border-slate-200 shadow-2xs flex items-center gap-3">
              <ShieldCheck size={20} className="text-[#00A859]" />
              <span className="text-xs font-bold text-[#082545]">
                {isFr ? '0% Commission sur vos ventes' : isAr ? '0% عمولة على مبيعاتك' : '0% Commission on your sales'}
              </span>
            </div>
          </div>

          {/* Configurator Steps */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
            
            {/* Left Options (7 Cols) */}
            <div className="lg:col-span-7 space-y-4">
              
              {/* Item 1: Base Website */}
              <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-[#00A859] shadow-2xs flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#E6F7EF] text-[#00A859] flex items-center justify-center font-extrabold shrink-0 mt-0.5">
                    <Layers size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-extrabold text-[#082545] text-sm sm:text-base leading-snug">{texts.baseTitle}</h4>
                      <span className="bg-slate-100 text-slate-600 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase whitespace-nowrap shrink-0">
                        {isFr ? 'Inclus de base' : isAr ? 'أساسي' : 'Base Included'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{texts.baseDesc}</p>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start shrink-0 pt-2.5 sm:pt-0 border-t sm:border-t-0 border-slate-100 text-right">
                  <span className="text-xs text-slate-400 font-semibold sm:hidden">{isFr ? 'Inclus :' : isAr ? 'السعر:' : 'Included:'}</span>
                  <div>
                    <span className="text-lg sm:text-xl font-[800] text-[#082545]">{texts.basePrice}</span>
                    <span className="block text-[11px] text-slate-400 font-semibold">{texts.baseOneTime}</span>
                  </div>
                </div>
              </div>

              {/* Categorized Add-ons List */}
              <div className="space-y-4 pt-2">

                {/* CATEGORY 1: Canaux de Commande */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 pt-1 pb-0.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#082545]/80 bg-slate-200/70 px-3 py-1 rounded-md">
                      {texts.catChannels}
                    </span>
                    <div className="flex-1 h-px bg-slate-200" />
                  </div>

                  {/* Add-on 1: WhatsApp */}
                  <div className={`rounded-2xl border-2 transition-all overflow-hidden ${
                    includeWhatsapp 
                      ? 'bg-white border-[#00A859] shadow-sm ring-1 ring-[#00A859]/10' 
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}>
                    <div 
                      onClick={() => toggleExpand('whatsapp')}
                      className="p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); setIncludeWhatsapp(!includeWhatsapp); }}
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center font-bold shrink-0 transition-all ${
                            includeWhatsapp ? 'bg-[#00A859] text-white shadow-xs' : 'bg-slate-200 text-slate-500 hover:bg-slate-300'
                          }`}
                        >
                          {includeWhatsapp ? <Check size={16} /> : <Plus size={16} />}
                        </button>

                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
                          <h4 className="font-extrabold text-[#082545] text-xs sm:text-sm leading-snug">{texts.addonWhatsappTitle}</h4>
                          <span className="bg-[#E6F7EF] text-[#00A859] text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase shrink-0">
                            + ADD-ON
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <div className="text-end">
                          <span className="text-sm sm:text-base font-[800] text-[#00A859]">{texts.addonPrice}</span>
                          <span className="hidden sm:inline text-[10px] text-slate-400 font-semibold ms-1">({texts.addonOneTime})</span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); toggleExpand('whatsapp'); }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                        >
                          {expandedAddons['whatsapp'] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </button>
                      </div>
                    </div>

                    {expandedAddons['whatsapp'] && (
                      <div className="px-4 pb-4 pt-1 border-t border-slate-100 bg-slate-50/60 text-xs text-slate-600 leading-relaxed">
                        <p>{texts.addonWhatsappDesc}</p>
                      </div>
                    )}
                  </div>

                  {/* Add-on 2: Écran de Commande Centralisé */}
                  <div className={`rounded-2xl border-2 transition-all overflow-hidden ${
                    includeScreen 
                      ? 'bg-white border-[#00A859] shadow-sm ring-1 ring-[#00A859]/10' 
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}>
                    <div 
                      onClick={() => toggleExpand('screen')}
                      className="p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); toggleScreen(); }}
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center font-bold shrink-0 transition-all ${
                            includeScreen ? 'bg-[#00A859] text-white shadow-xs' : 'bg-slate-200 text-slate-500 hover:bg-slate-300'
                          }`}
                        >
                          {includeScreen ? <Check size={16} /> : <Plus size={16} />}
                        </button>

                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
                          <h4 className="font-extrabold text-[#082545] text-xs sm:text-sm leading-snug">{texts.addonScreenTitle}</h4>
                          <span className="bg-[#E6F7EF] text-[#00A859] text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase shrink-0">
                            + ADD-ON
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <div className="text-end">
                          <span className="text-sm sm:text-base font-[800] text-[#00A859]">{texts.addonPrice}</span>
                          <span className="hidden sm:inline text-[10px] text-slate-400 font-semibold ms-1">({texts.addonOneTime})</span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); toggleExpand('screen'); }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                        >
                          {expandedAddons['screen'] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </button>
                      </div>
                    </div>

                    {expandedAddons['screen'] && (
                      <div className="px-4 pb-4 pt-1 border-t border-slate-100 bg-slate-50/60 text-xs text-slate-600 leading-relaxed">
                        <p>{texts.addonScreenDesc}</p>
                      </div>
                    )}
                  </div>

                  {/* Add-on 3 (Sub-option): Diffusion Multi-Postes */}
                  <div className={`ms-3 sm:ms-5 rounded-2xl border-2 transition-all overflow-hidden ${
                    !includeScreen 
                      ? 'bg-slate-100/70 border-slate-200/80 opacity-80 hover:border-slate-300' 
                      : includeMultiStation
                        ? 'bg-emerald-50/40 border-[#00A859] shadow-xs'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}>
                    <div 
                      onClick={() => toggleExpand('multiStation')}
                      className="p-3 sm:p-3.5 flex items-center justify-between gap-3 cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); toggleMultiStation(); }}
                          className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center font-bold shrink-0 transition-all ${
                            includeMultiStation && includeScreen ? 'bg-[#00A859] text-white shadow-xs' : 'bg-slate-200 text-slate-500 hover:bg-slate-300'
                          }`}
                        >
                          {includeMultiStation && includeScreen ? <Check size={14} /> : <Plus size={14} />}
                        </button>

                        <div className="flex flex-wrap items-center gap-1.5 min-w-0 flex-1">
                          <span className="bg-slate-200 text-slate-700 text-[8px] sm:text-[9px] font-bold px-1.5 py-0.5 rounded-md uppercase shrink-0">
                            {isFr ? 'OPTION EXTENSION' : isAr ? 'خيار إضافي' : 'EXTENDED OPTION'}
                          </span>
                          <h4 className="font-extrabold text-[#082545] text-xs sm:text-sm leading-snug">{texts.addonMultiTitle}</h4>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <div className="text-end">
                          <span className="text-xs sm:text-sm font-[800] text-[#00A859]">{texts.addonPrice}</span>
                          <span className="hidden sm:inline text-[10px] text-slate-400 font-semibold ms-1">({texts.addonOneTime})</span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); toggleExpand('multiStation'); }}
                          className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                        >
                          {expandedAddons['multiStation'] ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                      </div>
                    </div>

                    {expandedAddons['multiStation'] && (
                      <div className="px-4 pb-3.5 pt-1 border-t border-slate-100 bg-slate-50/60 text-xs text-slate-600 leading-relaxed">
                        <p>{texts.addonMultiDesc}</p>
                        {!includeScreen && (
                          <span className="inline-block text-[10px] text-[#00A859] font-bold mt-1.5">
                            {isFr ? '↳ Activer l\'Écran Centralisé pour débloquer cette option' : isAr ? '↳ تفعيل الشاشة المركزية لفتح هذا الخيار' : '↳ Enable Central Screen to unlock'}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                </div>

                {/* CATEGORY 2: QR & Tables */}
                <div className="space-y-2.5 pt-2">
                  <div className="flex items-center gap-2 pt-1 pb-0.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#082545]/80 bg-slate-200/70 px-3 py-1 rounded-md">
                      {texts.catQrTables}
                    </span>
                    <div className="flex-1 h-px bg-slate-200" />
                  </div>

                  {/* Add-on 4: QR Codes par Table */}
                  <div className={`rounded-2xl border-2 transition-all overflow-hidden ${
                    includeTableQr 
                      ? 'bg-white border-[#00A859] shadow-sm ring-1 ring-[#00A859]/10' 
                      : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                  }`}>
                    <div 
                      onClick={() => toggleExpand('tableQr')}
                      className="p-3.5 sm:p-4 flex items-center justify-between gap-3 cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); setIncludeTableQr(!includeTableQr); }}
                          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center font-bold shrink-0 transition-all ${
                            includeTableQr ? 'bg-[#00A859] text-white shadow-xs' : 'bg-slate-200 text-slate-500 hover:bg-slate-300'
                          }`}
                        >
                          {includeTableQr ? <Check size={16} /> : <Plus size={16} />}
                        </button>

                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0 flex-1">
                          <h4 className="font-extrabold text-[#082545] text-xs sm:text-sm leading-snug">{texts.addonTableQrTitle}</h4>
                          <span className="bg-[#E6F7EF] text-[#00A859] text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase shrink-0">
                            + ADD-ON
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                        <div className="text-end">
                          <span className="text-sm sm:text-base font-[800] text-[#00A859]">{texts.addonPrice}</span>
                          <span className="hidden sm:inline text-[10px] text-slate-400 font-semibold ms-1">({texts.addonOneTime})</span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); toggleExpand('tableQr'); }}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                        >
                          {expandedAddons['tableQr'] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                        </button>
                      </div>
                    </div>

                    {expandedAddons['tableQr'] && (
                      <div className="px-4 pb-4 pt-1 border-t border-slate-100 bg-slate-50/60 text-xs text-slate-600 leading-relaxed">
                        <p>{texts.addonTableQrDesc}</p>
                      </div>
                    )}
                  </div>

                </div>

              </div>

            </div>

            {/* Right Result Panel (5 Cols) */}
            <div className="lg:col-span-5 bg-[#082545] text-white rounded-3xl p-5 sm:p-7 flex flex-col justify-between shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-[#00A859]/20 rounded-full blur-2xl pointer-events-none"></div>

              <div>
                <span className="text-xs font-bold text-[#00A859] uppercase tracking-wider block mb-2">
                  {isFr ? 'RÉCAPITULATIF DE VOTRE SÉLECTION' : isAr ? 'ملخص باقتك المختارة' : 'PACKAGE SUMMARY'}
                </span>

                <div className="space-y-4 my-4 sm:my-6">
                  {/* Creation Total */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 gap-2">
                    <span className="text-xs text-slate-300 font-medium">{texts.totalSetupLabel}</span>
                    <span className="text-xl sm:text-2xl font-[800] text-[#00A859] shrink-0">{totalSetup} DH</span>
                  </div>

                  {/* Monthly Subscription */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 gap-2">
                    <span className="text-xs text-slate-300 font-medium">{texts.monthlyLabel}</span>
                    <span className="text-xl sm:text-2xl font-[800] text-white shrink-0">{monthlyFee} DH <span className="text-xs font-normal text-slate-400">/ {isFr ? 'mois' : isAr ? 'شهر' : 'mo'}</span></span>
                  </div>

                  {/* Breakdown Rules Note */}
                  <div className="bg-white/5 rounded-xl p-3 text-[11px] space-y-1 text-slate-300 font-medium border border-white/10">
                    <p className={addonsCount === 0 ? 'text-[#00A859] font-bold' : ''}>• {texts.monthlyRule0}</p>
                    <p className={addonsCount === 1 ? 'text-[#00A859] font-bold' : ''}>• {texts.monthlyRule1}</p>
                    <p className={addonsCount >= 2 ? 'text-[#00A859] font-bold' : ''}>• {texts.monthlyRule2}</p>
                  </div>
                </div>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#00A859] text-white font-[700] text-sm py-3.5 sm:py-4 px-4 sm:px-6 rounded-2xl shadow-lg hover:bg-[#008f4c] transition-all flex items-center justify-center text-center gap-2 cursor-pointer active:scale-[0.98] mt-4"
              >
                <span className="text-center font-bold tracking-tight whitespace-nowrap">{texts.ctaText}</span>
                <ArrowRight size={18} className={`shrink-0 ${isRtl ? 'rotate-180' : ''}`} />
              </a>

            </div>

          </div>

        </div>

        {/* Dark Navy Morocco Callout */}
        <div className="bg-[#082545] text-white rounded-[32px] p-8 sm:p-12 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#00A859]/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="space-y-3 max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-[#00A859] backdrop-blur-md">
              <Sparkles size={14} />
              <span>{isFr ? 'Installation sous 24h partout au Maroc' : isAr ? 'تركيب خلال 24 ساعة في المغرب' : '24h Setup Across Morocco'}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-[800] tracking-tight">
              {isFr ? 'Prêt à éliminer les commissions sur vos commandes ?' : isAr ? 'هل أنت جاهز لإلغاء العمولات عن جميع طلباتك؟' : 'Ready to eliminate all per-order commissions?'}
            </h3>

            <p className="text-slate-300 text-sm leading-relaxed">
              {isFr ? 'Nos experts Amplify Growth Studio vous accompagnent et mettent votre système en ligne rapidement.' : isAr ? 'خبراء أمبليفاي ستوديو يرافقونك في إعداد نظامك في أقل من 24 ساعة.' : 'Amplify Growth Studio experts will set up your system within 24 hours.'}
            </p>
          </div>

          <div className="shrink-0 w-full sm:w-auto">
            <a
              href="https://wa.me/212611053649?text=Bonjour%20Amplify%20Growth%20Studio,%20je%20souhaite%20lancer%20mon%20restaurant"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#00A859] text-white font-[700] text-base px-8 py-4 rounded-[16px] shadow-lg hover:bg-[#008f4c] transition-all flex items-center justify-center gap-3 active:scale-[0.98] cursor-pointer"
            >
              <span>{isFr ? 'Contacter Support +212 611 05 36 49' : isAr ? 'تواصل معنا +212 611 05 36 49' : 'Contact Support +212 611 05 36 49'}</span>
              <ArrowRight size={20} className={isRtl ? 'rotate-180' : ''} />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
