import React, { useState } from 'react';
import { 
  Building2, 
  Check, 
  Edit3, 
  Plus, 
  Trash2, 
  Sparkles, 
  Store,
  MapPin,
  UtensilsCrossed,
  ArrowRight
} from 'lucide-react';
import { Language, RestaurantConfig, MenuItem } from '../types';
import { TRANSLATIONS, RESTAURANT_PRESETS } from '../data/presetData';

interface RestaurantConfiguratorProps {
  currentLang: Language;
  currentRestaurant: RestaurantConfig;
  onSelectRestaurant: (config: RestaurantConfig) => void;
  accentColor?: string;
}

export const RestaurantConfigurator: React.FC<RestaurantConfiguratorProps> = ({
  currentLang,
  currentRestaurant,
  onSelectRestaurant,
  accentColor = '#00A859'
}) => {
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'AR';
  const isFr = currentLang === 'FR';
  const isAr = currentLang === 'AR';

  const [isEditing, setIsEditing] = useState(false);
  const [editedConfig, setEditedConfig] = useState<RestaurantConfig>(currentRestaurant);

  // Sync editedConfig when currentRestaurant prop updates from outside
  React.useEffect(() => {
    if (!isEditing) {
      setEditedConfig(currentRestaurant);
    }
  }, [currentRestaurant, isEditing]);

  // New item form state inside customizer
  const [newItemName, setNewItemName] = useState('');
  const [newItemPrice, setNewItemPrice] = useState<number>(50);
  const [newItemCategory, setNewItemCategory] = useState<MenuItem['category']>('mains');

  const scrollToDemoSection = () => {
    // Wait for DOM layout shifts/collapse to finish before calculating top position
    setTimeout(() => {
      const demoEl = document.getElementById('demo');
      if (demoEl) {
        const headerOffset = 80;
        const elementPosition = demoEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: 'smooth'
        });
      }
    }, 120);
  };

  const handleApplyCustomConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onSelectRestaurant({ ...editedConfig });
    setIsEditing(false);
    scrollToDemoSection();
  };

  const handleUpdateItem = (id: string, name: string, price: number, category: MenuItem['category']) => {
    setEditedConfig(prev => ({
      ...prev,
      menu: prev.menu.map(m => m.id === id ? { ...m, name, price, category } : m)
    }));
  };

  const handleAddItem = () => {
    if (!newItemName.trim()) return;
    const newItem: MenuItem = {
      id: 'custom-' + Date.now(),
      name: newItemName.trim(),
      price: newItemPrice,
      category: newItemCategory,
      description: isFr ? 'Préparé sur commande par le chef.' : isAr ? 'طازج من إعداد الطاهي.' : 'Freshly prepared by the chef.'
    };
    setEditedConfig(prev => ({
      ...prev,
      menu: [...prev.menu, newItem]
    }));
    setNewItemName('');
  };

  const handleRemoveItem = (id: string) => {
    setEditedConfig(prev => ({
      ...prev,
      menu: prev.menu.filter(m => m.id !== id)
    }));
  };

  // Localized texts object
  const texts = {
    badge: isFr ? 'CONCEPTS DÉMO & SUR-MESURE' : isAr ? 'نماذج ومخصص' : 'DEMO CONCEPTS & CUSTOM',
    active: isFr ? 'Actif' : isAr ? 'نشط' : 'Active',
    activeInDemo: isFr ? 'Actif dans la démo ci-dessus' : isAr ? 'نشط في العرض المباشر' : 'Active in live demo above',
    testConcept: isFr ? 'Tester ce concept' : isAr ? 'تجربة هذا النموذج' : 'Test this concept',
    dishesCount: (count: number, currency: string) => 
      isFr ? `${count} Plats au menu (${currency})` 
      : isAr ? `${count} أطباق في القائمة (${currency})` 
      : `${count} Menu items (${currency})`,
    customizerBannerBadge: isFr 
      ? 'GÉNÉRATEUR DE DÉMO INTERACTIVE' 
      : isAr 
      ? 'مولد العرض المباشر التفاعلي' 
      : 'LIVE DEMO GENERATOR',
    customizerBannerTitle: isFr
      ? 'Envie de voir votre propre restaurant en action ?'
      : isAr
      ? 'تريد رؤية مطعمك الخاص مباشرة في العرض التفاعلي؟'
      : 'Want to see your own restaurant in action?',
    customizerBannerDesc: isFr 
      ? 'Personnalisez le nom, le menu et les couleurs en 1 clic, et regardez la démo se transformer instantanément.' 
      : isAr 
      ? 'خصص الاسم والمنيو والألوان بنقرة واحدة، وشاهد العرض التفاعلي يتغير فوراً.' 
      : 'Customize the name, menu items, and colors in 1 click, and watch the live demo transform instantly.',
    customizerCtaOpen: isFr ? 'Configurer mon propre restaurant' : isAr ? 'خصّص مطعمي الخاص' : 'Set Up My Own Restaurant',
    customizerCtaClose: isFr ? 'Fermer la personnalisation' : isAr ? 'إغلاق التخصيص' : 'Close Customization',
    closeForm: isFr ? 'Fermer la personnalisation' : isAr ? 'إغلاق التخصيص' : 'Close Customization',
    openForm: t.customizerTab,
    formHeaderTitle: isFr ? 'Personnalisation Client & Démo en Direct' : isAr ? 'تخصيص العميل والعرض المباشر' : 'Client Customization & Live Preview',
    formHeaderSubtitle: isFr ? 'Ajustez les détails ci-dessous. Chaque modification est appliquée immédiatement sur la démo.' : isAr ? 'عدّل التفاصيل أدناه. كل تغيير يظهر فوراً في العرض المباشر.' : 'Adjust the details below. Every change is immediately applied to the live demo.',
    labelName: isFr ? 'Nom du Restaurant *' : isAr ? 'اسم المطعم *' : 'Restaurant Name *',
    phName: isFr ? 'ex. Le Petit Bistro' : isAr ? 'مثال: البسترو الصغير' : 'e.g., Le Petit Bistro',
    labelSlogan: isFr ? 'Slogan / En-tête *' : isAr ? 'الشعار / العنوان الفرعي *' : 'Slogan / Subtitle *',
    phSlogan: isFr ? 'ex. Commandez directement sur WhatsApp, 0% commission' : isAr ? 'مثال: اطلب مباشرة عبر واتساب بدون عمولة' : 'e.g., Easy WhatsApp ordering, 0% commission',
    labelAddress: isFr ? 'Ville / Adresse *' : isAr ? 'المدينة / العنوان *' : 'City / Address *',
    phAddress: isFr ? 'ex. Boulevard Anfa, Casablanca' : isAr ? 'مثال: شارع أنفا، الدار البيضاء' : 'e.g., Boulevard Anfa, Casablanca',
    labelCurrency: isFr ? 'Devise (Monnaie)' : isAr ? 'العملة' : 'Currency',
    currencyDh: isFr ? 'DH (Dirham - Maroc)' : isAr ? 'درهم (المغرب)' : 'DH (Dirham - Morocco)',
    currencyEur: isFr ? '€ (Euro - Europe)' : isAr ? '€ (أورو)' : '€ (Euro)',
    currencyUsd: isFr ? '$ (US Dollar)' : isAr ? '$ (دولار أمريكي)' : '$ (US Dollar)',
    menuHeader: (currency: string) => isFr ? `Gérer les plats du menu de démo & prix (${currency})` : isAr ? `إدارة أطباق القائمة والعرض المباشر (${currency})` : `Manage Demo Menu Dishes & Prices (${currency})`,
    catMains: isFr ? 'Plat principal' : isAr ? 'طبق رئيسي' : 'Main Course',
    catStarters: isFr ? 'Entrée' : isAr ? 'مقبلات' : 'Starter',
    catPizza: isFr ? 'Pizza / Pasta' : isAr ? 'بيتزا / باستا' : 'Pizza / Pasta',
    catDrinks: isFr ? 'Boisson' : isAr ? 'مشروب' : 'Drink',
    catDesserts: isFr ? 'Dessert' : isAr ? 'حلويات' : 'Dessert',
    phDishName: isFr ? 'Nom du plat' : isAr ? 'اسم الطبق' : 'Dish name',
    deleteDish: isFr ? 'Supprimer le plat' : isAr ? 'حذف الطبق' : 'Delete dish',
    phNewDish: isFr ? 'Nouveau plat (ex. Pastilla Poulet)' : isAr ? 'طبق جديد (مثال: بسطيلة دجاج)' : 'New dish (e.g. Chicken Pastilla)',
    phPrice: isFr ? 'Prix' : isAr ? 'السعر' : 'Price',
    btnAdd: isFr ? 'Ajouter' : isAr ? 'إضافة' : 'Add',
    btnCancel: isFr ? 'Annuler' : isAr ? 'إلغاء' : 'Cancel',
    btnSubmit: isFr ? 'Appliquer à la démo en direct' : isAr ? 'تطبيق التخصيص على العرض المباشر' : 'Apply Customization to Live Demo'
  };

  return (
    <section id="features" className="py-10 sm:py-16 md:py-20 bg-slate-50/50 border-b border-slate-100 scroll-mt-10" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 bg-[#E6F7EF]" style={{ color: accentColor }}>
            <Building2 size={14} />
            <span>{texts.badge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-[800] text-[#082545] tracking-tight mb-4">
            {t.sectorTitle}
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            {t.sectorSubtitle}
          </p>

        </div>

        {/* Preset Restaurant Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {RESTAURANT_PRESETS.map((preset) => {
            const isSelected = currentRestaurant.id === preset.id && !isEditing;
            const cuisineTag = isFr ? preset.cuisineTagFr : isAr ? preset.cuisineTagAr : preset.cuisineTagEn;

            return (
              <div
                key={preset.id}
                onClick={() => {
                  onSelectRestaurant(preset);
                  setEditedConfig(preset);
                  setIsEditing(false);
                  scrollToDemoSection();
                }}
                className={`group rounded-[28px] overflow-hidden border-2 cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                  isSelected 
                    ? 'border-[#00A859] bg-white shadow-xl ring-4 ring-[#00A859]/15' 
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-lg'
                }`}
              >
                {/* Card Header with Image Banner */}
                <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                  <img 
                    src={preset.bannerUrl || preset.menu[0]?.imageUrl} 
                    alt={preset.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082545]/90 via-[#082545]/30 to-black/30" />
                  
                  {/* Cuisine Concept Tag */}
                  {cuisineTag && (
                    <div className="absolute top-3 left-3 z-10">
                      <span 
                        className="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md backdrop-blur-md"
                        style={{ backgroundColor: preset.primaryColor || '#00A859' }}
                      >
                        {cuisineTag}
                      </span>
                    </div>
                  )}

                  {/* Active Indicator Badge */}
                  {isSelected && (
                    <div className="absolute top-3 right-3 z-10">
                      <span className="bg-[#00A859] text-white text-xs font-extrabold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg border border-white/20 animate-in fade-in">
                        <Check size={14} className="stroke-[3]" />
                        <span>{texts.active}</span>
                      </span>
                    </div>
                  )}

                  {/* Restaurant Name & Location Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 z-10 text-white">
                    <span className="text-[11px] font-bold text-emerald-300 flex items-center gap-1 mb-0.5">
                      <MapPin size={12} /> {preset.city}, Maroc
                    </span>
                    <h3 className="font-extrabold text-xl text-white drop-shadow-sm leading-snug">
                      {preset.name}
                    </h3>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-slate-600 font-medium line-clamp-2 mb-4 leading-relaxed">
                    {preset.slogan}
                  </p>

                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-500 border-t border-slate-100 pt-3">
                      <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg">
                        {texts.dishesCount(preset.menu.length, preset.currency)}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">
                        0% Commission
                      </span>
                    </div>

                    {/* Action / Active Footer Button Indicator */}
                    <div className={`mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold rounded-xl px-3.5 py-2.5 transition-all ${
                      isSelected
                        ? 'bg-[#E6F7EF] text-[#00A859]'
                        : 'bg-slate-50 text-slate-700 group-hover:bg-[#082545] group-hover:text-white'
                    }`}>
                      <span>
                        {isSelected ? `✓ ${texts.activeInDemo}` : texts.testConcept}
                      </span>
                      <ArrowRight size={14} className={`transition-transform ${isSelected ? '' : 'group-hover:translate-x-1'}`} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Standalone Customizer Callout Banner */}
        <div className="mt-6 mb-12">
          <div className="bg-gradient-to-br from-[#082545] via-[#0d3461] to-[#082545] text-white rounded-[32px] p-6 sm:p-8 md:p-10 shadow-2xl border border-slate-700/60 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Ambient Background Blur Glow */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#00A859]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#00A859]/10 rounded-full blur-2xl pointer-events-none" />
            
            {/* Left Content */}
            <div className="relative z-10 max-w-2xl text-center md:text-left rtl:md:text-right">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider mb-3.5 bg-[#00A859]/20 border border-[#00A859]/40 text-emerald-300">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00A859] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00A859]"></span>
                </span>
                <span>{texts.customizerBannerBadge}</span>
              </div>

              <h3 className="text-xl sm:text-2xl md:text-3xl font-[800] text-white tracking-tight mb-2.5 leading-snug">
                {texts.customizerBannerTitle}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
                {texts.customizerBannerDesc}
              </p>
            </div>

            {/* Right Action Button */}
            <div className="relative z-10 shrink-0 w-full md:w-auto">
              <button
                type="button"
                onClick={() => {
                  const nextState = !isEditing;
                  setIsEditing(nextState);
                  if (nextState) {
                    setTimeout(() => {
                      document.getElementById('customizer-form')?.scrollIntoView({ behavior: 'smooth' });
                    }, 150);
                  }
                }}
                className={`w-full md:w-auto inline-flex items-center justify-center gap-3 font-extrabold text-xs sm:text-sm md:text-base px-7 py-4 rounded-2xl shadow-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                  isEditing
                    ? 'bg-slate-700 hover:bg-slate-600 text-white border border-slate-500'
                    : 'bg-[#00A859] hover:bg-[#00924d] text-white shadow-[#00A859]/30 ring-4 ring-[#00A859]/20'
                }`}
              >
                <Sparkles size={20} className={isEditing ? 'text-slate-300' : 'text-white animate-pulse'} />
                <span>{isEditing ? texts.customizerCtaClose : texts.customizerCtaOpen}</span>
              </button>
            </div>

          </div>
        </div>

        {/* Live Restaurant Customizer Form */}
        {isEditing && (
          <form 
            id="customizer-form"
            onSubmit={handleApplyCustomConfig}
            className="bg-slate-50 p-6 sm:p-10 rounded-[32px] border border-slate-200 shadow-xl max-w-4xl mx-auto space-y-8 animate-in fade-in scroll-mt-24"
          >
            <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
              <div className="w-10 h-10 rounded-xl bg-[#00A859] text-white flex items-center justify-center">
                <UtensilsCrossed size={20} />
              </div>
              <div>
                <h3 className="font-extrabold text-xl text-[#082545]">{texts.formHeaderTitle}</h3>
                <p className="text-xs text-slate-500">{texts.formHeaderSubtitle}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div>
                <label className="block text-xs font-extrabold text-[#082545] uppercase mb-1">
                  {texts.labelName}
                </label>
                <input
                  type="text"
                  required
                  value={editedConfig.name}
                  onChange={e => setEditedConfig({ ...editedConfig, name: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-[#082545] focus:outline-none focus:border-[#00A859]"
                  placeholder={texts.phName}
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#082545] uppercase mb-1">
                  {texts.labelSlogan}
                </label>
                <input
                  type="text"
                  required
                  value={editedConfig.slogan}
                  onChange={e => setEditedConfig({ ...editedConfig, slogan: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-[#082545] focus:outline-none focus:border-[#00A859]"
                  placeholder={texts.phSlogan}
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#082545] uppercase mb-1">
                  {texts.labelAddress}
                </label>
                <input
                  type="text"
                  required
                  value={editedConfig.address}
                  onChange={e => setEditedConfig({ ...editedConfig, address: e.target.value, city: e.target.value.split(',')[0] || 'Casablanca' })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-[#082545] focus:outline-none focus:border-[#00A859]"
                  placeholder={texts.phAddress}
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-[#082545] uppercase mb-1">
                  {texts.labelCurrency}
                </label>
                <select
                  value={editedConfig.currency}
                  onChange={e => setEditedConfig({ ...editedConfig, currency: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-semibold text-[#082545] focus:outline-none focus:border-[#00A859]"
                >
                  <option value="DH">{texts.currencyDh}</option>
                  <option value="€">{texts.currencyEur}</option>
                  <option value="$">{texts.currencyUsd}</option>
                </select>
              </div>

            </div>

            {/* Menu Items Editor */}
            <div className="border-t border-slate-200 pt-6">
              <h4 className="font-extrabold text-base text-[#082545] mb-3">
                {texts.menuHeader(editedConfig.currency)}
              </h4>
              
              <div className="space-y-3 mb-6">
                {editedConfig.menu.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row items-center justify-between bg-white p-3 rounded-xl border border-slate-200 text-xs font-semibold gap-2">
                    <div className="flex items-center gap-2 w-full sm:w-auto flex-1">
                      <select
                        value={item.category}
                        onChange={e => handleUpdateItem(item.id, item.name, item.price, e.target.value as any)}
                        className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-xs font-bold text-slate-700"
                      >
                        <option value="mains">{texts.catMains}</option>
                        <option value="starters">{texts.catStarters}</option>
                        <option value="pizza">{texts.catPizza}</option>
                        <option value="drinks">{texts.catDrinks}</option>
                        <option value="desserts">{texts.catDesserts}</option>
                      </select>
                      <input
                        type="text"
                        value={item.name}
                        onChange={e => handleUpdateItem(item.id, e.target.value, item.price, item.category)}
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs font-bold text-[#082545] focus:outline-none focus:border-[#00A859]"
                        placeholder={texts.phDishName}
                      />
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                      <input
                        type="number"
                        value={item.price}
                        onChange={e => handleUpdateItem(item.id, item.name, Number(e.target.value), item.category)}
                        className="w-20 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1.5 text-xs font-bold text-[#00A859] text-right focus:outline-none focus:border-[#00A859]"
                      />
                      <span className="font-extrabold text-[#00A859]">{editedConfig.currency}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-slate-400 hover:text-red-500 cursor-pointer p-1 transition-colors"
                        title={texts.deleteDish}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add New Item Row */}
              <div className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row gap-3 items-center">
                <input
                  type="text"
                  placeholder={texts.phNewDish}
                  value={newItemName}
                  onChange={e => setNewItemName(e.target.value)}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-[#082545]"
                />
                <input
                  type="number"
                  placeholder={texts.phPrice}
                  value={newItemPrice}
                  onChange={e => setNewItemPrice(Number(e.target.value))}
                  className="w-24 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-[#082545]"
                />
                <select
                  value={newItemCategory}
                  onChange={e => setNewItemCategory(e.target.value as any)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-[#082545]"
                >
                  <option value="mains">{texts.catMains}</option>
                  <option value="starters">{texts.catStarters}</option>
                  <option value="pizza">{texts.catPizza}</option>
                  <option value="drinks">{texts.catDrinks}</option>
                  <option value="desserts">{texts.catDesserts}</option>
                </select>
                <button
                  type="button"
                  onClick={handleAddItem}
                  className="bg-[#00A859] text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center gap-1 cursor-pointer hover:bg-[#008f4c] shrink-0"
                >
                  <Plus size={14} /> {texts.btnAdd}
                </button>
              </div>

            </div>

            <div className="flex justify-end gap-3 border-t border-slate-200 pt-6">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-6 py-3 rounded-xl border border-slate-300 font-bold text-xs text-[#082545] cursor-pointer hover:bg-slate-100"
              >
                {texts.btnCancel}
              </button>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#00A859] text-white font-bold text-xs shadow-md cursor-pointer hover:bg-[#008f4c] flex items-center gap-2"
              >
                <Sparkles size={14} />
                <span>{texts.btnSubmit}</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </section>
  );
};

