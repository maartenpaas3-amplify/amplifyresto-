import React, { useState } from 'react';
import { 
  Smartphone, 
  QrCode, 
  ChefHat, 
  Calculator, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Check, 
  Send, 
  Search, 
  Printer, 
  Bell, 
  Sparkles,
  ArrowRight,
  Utensils,
  DollarSign,
  TrendingUp,
  X
} from 'lucide-react';
import { Language, RestaurantConfig, MenuItem, CartItem, KitchenOrder } from '../types';
import { TRANSLATIONS } from '../data/presetData';

interface InteractivePreviewProps {
  currentLang: Language;
  restaurant: RestaurantConfig;
  onOpenWhatsAppModal: (cart: CartItem[], total: number) => void;
  accentColor?: string;
}

export const InteractivePreview: React.FC<InteractivePreviewProps> = ({
  currentLang,
  restaurant,
  onOpenWhatsAppModal,
  accentColor = '#00A859'
}) => {
  const t = TRANSLATIONS[currentLang];
  const isRtl = currentLang === 'AR';

  // Demo tab state
  const [activeTab, setActiveTab] = useState<'customer' | 'qr' | 'kitchen' | 'roi'>('customer');

  // Customer Menu & Cart state inside simulator
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [cart, setCart] = useState<CartItem[]>([
    {
      item: restaurant.menu[0] || {
        id: 'm1',
        name: 'Tajine de Poulet aux Citrons Confits',
        category: 'mains',
        price: 75,
        description: 'Poulet fermier, citrons confits & olives.'
      },
      quantity: 1
    }
  ]);
  const [tableNumber, setTableNumber] = useState<string>('Table 04');
  const [orderType, setOrderType] = useState<'dine_in' | 'takeaway' | 'delivery'>('dine_in');

  // Kitchen Dashboard orders state
  const [kitchenOrders, setKitchenOrders] = useState<KitchenOrder[]>([]);

  // ROI Calculator state
  const [dailyOrdersCount, setDailyOrdersCount] = useState<number>(35);
  const [avgOrderValue, setAvgOrderValue] = useState<number>(120); // DH or €

  // Sync state whenever restaurant prop updates (e.g., custom configuration applied or preset changed)
  React.useEffect(() => {
    setSelectedCategory('all');

    if (restaurant.menu && restaurant.menu.length > 0) {
      // 1. Reset cart to use valid item(s) from the updated restaurant.menu
      setCart([
        {
          item: restaurant.menu[0],
          quantity: 1
        }
      ]);

      // 2. Build live kitchen orders matching the new restaurant's dishes and currency
      const item1 = restaurant.menu[0];
      const item2 = restaurant.menu[1] || restaurant.menu[0];
      const item3 = restaurant.menu[2] || restaurant.menu[0];

      const order1Items = [
        { name: item1.name, quantity: 1, price: item1.price },
        ...(item2 !== item1 ? [{ name: item2.name, quantity: 2, price: item2.price }] : [])
      ];
      const order1Total = order1Items.reduce((sum, i) => sum + i.price * i.quantity, 0);

      const order2Items = [
        { name: item3.name, quantity: 2, price: item3.price }
      ];
      const order2Total = order2Items.reduce((sum, i) => sum + i.price * i.quantity, 0);

      const locName = restaurant.address ? restaurant.address.split(',')[0] : restaurant.city || 'Marrakech';

      setKitchenOrders([
        {
          id: 'ord-101',
          orderNumber: '#WA-101',
          customerName: 'Karim B.',
          customerPhone: '+212 661 11 22 33',
          type: 'dine_in',
          tableOrAddress: 'Table 04',
          items: order1Items,
          totalPrice: order1Total,
          currency: restaurant.currency,
          timestamp: '12:42',
          status: 'new',
          whatsappMessage: 'Table 04'
        },
        {
          id: 'ord-100',
          orderNumber: '#WA-100',
          customerName: 'Sara M.',
          customerPhone: '+212 663 44 55 66',
          type: 'delivery',
          tableOrAddress: `${locName}, Apt 12`,
          items: order2Items,
          totalPrice: order2Total,
          currency: restaurant.currency,
          timestamp: '12:30',
          status: 'preparing',
          whatsappMessage: `${locName} Apt 12`
        }
      ]);
    }

    if (restaurant.currency === '€' || restaurant.currency === '$') {
      setAvgOrderValue(prev => (prev > 60 ? 25 : prev));
    } else if (restaurant.currency === 'DH') {
      setAvgOrderValue(prev => (prev < 50 ? 120 : prev));
    }
  }, [restaurant]);

  // Cart operations
  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.item.id === item.id);
      if (existing) {
        return prev.map(c => c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart(prev => {
      return prev.map(c => {
        if (c.item.id === itemId) {
          const newQty = c.quantity + delta;
          return newQty > 0 ? { ...c, quantity: newQty } : null;
        }
        return c;
      }).filter(Boolean) as CartItem[];
    });
  };

  const cartTotal = cart.reduce((sum, c) => sum + c.item.price * c.quantity, 0);

  // Kitchen order status update
  const updateOrderStatus = (orderId: string, nextStatus: KitchenOrder['status']) => {
    setKitchenOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: nextStatus } : o));
  };

  // ROI Calculations
  const monthlyOrders = dailyOrdersCount * 30;
  const monthlyRevenue = monthlyOrders * avgOrderValue;
  const glovoCommission = monthlyRevenue * 0.28; // 28% average delivery app fee
  const amplifyMonthlyCost = 399; // 399 DH / €39
  const netMonthlySavings = Math.max(0, Math.round(glovoCommission - amplifyMonthlyCost));
  const netYearlySavings = netMonthlySavings * 12;

  // Menu categories filter
  const filteredMenu = selectedCategory === 'all' 
    ? restaurant.menu 
    : restaurant.menu.filter(item => item.category === selectedCategory);

  return (
    <section id="demo" className="py-8 sm:py-16 md:py-20 bg-slate-50 border-b border-slate-200/80 scroll-mt-10" dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-12">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 bg-[#E6F7EF]" style={{ color: accentColor }}>
            <Sparkles size={14} />
            <span>{t.previewBadge}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-[800] text-[#082545] tracking-tight mb-4">
            {t.previewTitle}
          </h2>
          
          <p className="text-base sm:text-lg text-slate-600 font-normal">
            {t.previewSubtitle}
          </p>

        </div>

        {/* Tab Switcher for Demo Variants: 2x2 grid on mobile, pill row on tablet/desktop */}
        <div className="flex justify-center mb-6 sm:mb-10 w-full px-1 sm:px-0">
          <div className="grid grid-cols-2 sm:flex sm:inline-flex bg-white p-1.5 rounded-2xl sm:rounded-full border border-slate-200/90 shadow-sm gap-1.5 w-full sm:w-auto">
            
            <button
              onClick={() => setActiveTab('customer')}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-full text-xs sm:text-sm font-[700] transition-all cursor-pointer text-center leading-snug ${
                activeTab === 'customer'
                  ? 'text-white shadow-md'
                  : 'text-[#082545] hover:bg-slate-100'
              }`}
              style={{
                backgroundColor: activeTab === 'customer' ? accentColor : 'transparent'
              }}
            >
              <Smartphone size={16} className="shrink-0" />
              <span className="sm:whitespace-nowrap">{t.tabCustomerFlow}</span>
            </button>

            <button
              onClick={() => setActiveTab('qr')}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-full text-xs sm:text-sm font-[700] transition-all cursor-pointer text-center leading-snug ${
                activeTab === 'qr'
                  ? 'text-white shadow-md'
                  : 'text-[#082545] hover:bg-slate-100'
              }`}
              style={{
                backgroundColor: activeTab === 'qr' ? accentColor : 'transparent'
              }}
            >
              <QrCode size={16} className="shrink-0" />
              <span className="sm:whitespace-nowrap">{t.tabQrMenu}</span>
            </button>

            <button
              onClick={() => setActiveTab('kitchen')}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-full text-xs sm:text-sm font-[700] transition-all cursor-pointer text-center leading-snug ${
                activeTab === 'kitchen'
                  ? 'text-white shadow-md'
                  : 'text-[#082545] hover:bg-slate-100'
              }`}
              style={{
                backgroundColor: activeTab === 'kitchen' ? accentColor : 'transparent'
              }}
            >
              <ChefHat size={16} className="shrink-0" />
              <span className="sm:whitespace-nowrap">{t.tabKitchenDash}</span>
            </button>

            <button
              onClick={() => setActiveTab('roi')}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl sm:rounded-full text-xs sm:text-sm font-[700] transition-all cursor-pointer text-center leading-snug ${
                activeTab === 'roi'
                  ? 'text-white shadow-md'
                  : 'text-[#082545] hover:bg-slate-100'
              }`}
              style={{
                backgroundColor: activeTab === 'roi' ? accentColor : 'transparent'
              }}
            >
              <Calculator size={16} className="shrink-0" />
              <span className="sm:whitespace-nowrap">{t.tabRoiCalc}</span>
            </button>

          </div>
        </div>

        {/* DEMO TAB 1: CUSTOMER WHATSAPP FLOW SIMULATOR */}
        {activeTab === 'customer' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Interactive Phone Mockup */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full max-w-[380px] bg-[#082545] p-3 rounded-[40px] shadow-2xl border-4 border-slate-800 relative">
                
                {/* Smartphone Screen Container */}
                <div className="bg-white rounded-[32px] overflow-hidden flex flex-col h-[650px] relative text-slate-800">
                  
                  {/* Phone Header Banner */}
                  <div className="bg-[#082545] text-white p-4 pt-6 flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-base leading-tight flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#00A859] animate-pulse"></span>
                        {restaurant.name}
                      </h3>
                      <p className="text-[11px] text-slate-300 font-medium truncate max-w-[200px]">
                        {restaurant.slogan}
                      </p>
                    </div>
                    <span className="text-[10px] font-bold bg-[#E6F7EF] text-[#00A859] px-2 py-0.5 rounded-full">
                      WhatsApp Live
                    </span>
                  </div>

                  {/* Order Type & Table Selector */}
                  <div className="bg-slate-100 px-3 py-2 flex items-center justify-between border-b border-slate-200 text-xs">
                    <div className="flex gap-1 font-semibold">
                      <button 
                        onClick={() => setOrderType('dine_in')}
                        className={`px-2 py-1 rounded-md cursor-pointer ${orderType === 'dine_in' ? 'bg-[#00A859] text-white' : 'bg-white text-slate-700'}`}
                      >
                        {t.orderTypeDineIn}
                      </button>
                      <button 
                        onClick={() => setOrderType('takeaway')}
                        className={`px-2 py-1 rounded-md cursor-pointer ${orderType === 'takeaway' ? 'bg-[#00A859] text-white' : 'bg-white text-slate-700'}`}
                      >
                        {t.orderTypeTakeaway}
                      </button>
                      <button 
                        onClick={() => setOrderType('delivery')}
                        className={`px-2 py-1 rounded-md cursor-pointer ${orderType === 'delivery' ? 'bg-[#00A859] text-white' : 'bg-white text-slate-700'}`}
                      >
                        {t.orderTypeDelivery}
                      </button>
                    </div>
                    {orderType === 'dine_in' && (
                      <span className="font-bold text-[#082545] bg-white px-2 py-1 rounded border border-slate-200">
                        {tableNumber}
                      </span>
                    )}
                  </div>

                  {/* Menu Category Filter Pills */}
                  <div className="flex gap-2 p-2.5 overflow-x-auto border-b border-slate-100 bg-white text-xs font-semibold custom-scrollbar shrink-0">
                    {['all', 'starters', 'mains', 'pizza', 'drinks', 'desserts'].map(cat => {
                      const catLabel = cat === 'all' ? t.catAll 
                        : cat === 'starters' ? t.catStarters 
                        : cat === 'mains' ? t.catMains 
                        : cat === 'pizza' ? t.catPizza 
                        : cat === 'drinks' ? t.catDrinks 
                        : cat === 'desserts' ? t.catDesserts : cat;
                      return (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-3 py-1 rounded-full whitespace-nowrap transition-all cursor-pointer ${
                            selectedCategory === cat 
                              ? 'bg-[#082545] text-white font-bold' 
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {catLabel}
                        </button>
                      );
                    })}
                  </div>

                  {/* Menu Items List inside phone */}
                  <div className="flex-1 overflow-y-auto p-3 space-y-3 custom-scrollbar bg-slate-50">
                    {filteredMenu.map(dish => {
                      const inCart = cart.find(c => c.item.id === dish.id);
                      return (
                        <div key={dish.id} className="bg-white p-3 rounded-2xl shadow-2xs border border-slate-100 flex gap-3 items-center">
                          {dish.imageUrl ? (
                            <img src={dish.imageUrl} alt={dish.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                          ) : (
                            <div className="w-16 h-16 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 text-[#00A859]">
                              <Utensils size={24} />
                            </div>
                          )}
                          <div className="flex-1 min-w-0" dir="ltr">
                            <div className="flex items-center justify-between">
                              <h4 className="font-bold text-xs text-[#082545] truncate text-left">{dish.name}</h4>
                            </div>
                            <p className="text-[11px] text-slate-500 line-clamp-1 text-left">{dish.description}</p>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-xs font-extrabold text-[#00A859]">
                                {dish.price} {restaurant.currency}
                              </span>
                              {inCart ? (
                                <div className="flex items-center gap-1.5 bg-slate-100 px-2 py-0.5 rounded-lg">
                                  <button onClick={() => updateQuantity(dish.id, -1)} className="text-slate-600 font-bold hover:text-red-500 cursor-pointer text-xs p-0.5">
                                    -
                                  </button>
                                  <span className="text-xs font-extrabold text-[#082545]">{inCart.quantity}</span>
                                  <button onClick={() => updateQuantity(dish.id, 1)} className="text-slate-600 font-bold hover:text-[#00A859] cursor-pointer text-xs p-0.5">
                                    +
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => addToCart(dish)}
                                  className="bg-[#00A859] text-white text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-2xs hover:opacity-90 cursor-pointer"
                                >
                                  <Plus size={12} />
                                  {t.chooseDish}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Bottom Cart Action Bar inside phone */}
                  <div className="bg-white p-3 border-t border-slate-200 shadow-lg">
                    <div className="flex items-center justify-between text-xs mb-2 font-bold text-[#082545]">
                      <span>{t.cartTotalLabel} ({cart.reduce((s, c) => s + c.quantity, 0)} {cart.reduce((s, c) => s + c.quantity, 0) > 1 ? t.cartArticlesLabel : t.cartArticleLabel}):</span>
                      <span className="text-sm font-extrabold text-[#00A859]">
                        {cartTotal} {restaurant.currency}
                      </span>
                    </div>

                    <button
                      onClick={() => onOpenWhatsAppModal(cart, cartTotal)}
                      disabled={cart.length === 0}
                      className="w-full bg-[#00A859] text-white font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs shadow-md hover:bg-[#008f4c] transition-all disabled:opacity-50 cursor-pointer"
                    >
                      <Send size={14} />
                      <span>{t.sendViaWhatsapp}</span>
                    </button>
                  </div>

                </div>

              </div>
            </div>

            {/* Right Column: Explanatory Card */}
            <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-[24px] shadow-sm border border-slate-200/80 space-y-6">
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#E6F7EF] flex items-center justify-center text-[#00A859] shrink-0 font-extrabold">
                  <Smartphone size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#082545]">
                    {t.fastOrderingTitle}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {t.fastOrderingDesc}
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm text-[#082545]">
                
                <div className="flex gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-6 h-6 rounded-full bg-[#00A859] text-white flex items-center justify-center text-xs font-bold shrink-0">1</div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.customerPickTitle}</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{t.customerPickDesc}</p>
                  </div>
                </div>

                <div className="flex gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-6 h-6 rounded-full bg-[#00A859] text-white flex items-center justify-center text-xs font-bold shrink-0">2</div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.autoWhatsappFormatTitle}</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{t.autoWhatsappFormatDesc}</p>
                  </div>
                </div>

                <div className="flex gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-6 h-6 rounded-full bg-[#00A859] text-white flex items-center justify-center text-xs font-bold shrink-0">3</div>
                  <div>
                    <h4 className="font-bold text-slate-900">{t.directContactTitle}</h4>
                    <p className="text-xs text-slate-600 mt-0.5">{t.directContactDesc}</p>
                  </div>
                </div>

              </div>

              {/* Callout box */}
              <div className="p-4 rounded-2xl bg-[#E6F7EF] border border-[#00A859]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div className="w-full sm:w-auto">
                  <span className="text-xs font-bold text-[#00A859] uppercase block">{t.testFlowPromptTitle}</span>
                  <span className="text-xs sm:text-sm font-extrabold text-[#082545] block leading-snug">{t.testFlowPromptDesc}</span>
                </div>
                <button
                  onClick={() => onOpenWhatsAppModal(cart, cartTotal)}
                  className="w-full sm:w-auto shrink-0 bg-[#00A859] text-white font-bold text-xs px-4 py-2.5 sm:py-2 rounded-xl shadow-xs hover:bg-[#008f4c] cursor-pointer text-center whitespace-nowrap"
                >
                  {t.testNow}
                </button>
              </div>

            </div>

          </div>
        )}

        {/* DEMO TAB 2: DIGITAAL MENU & QR CARD */}
        {activeTab === 'qr' && (
          <div className="bg-white p-6 sm:p-10 rounded-[24px] shadow-sm border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#E6F7EF] text-[#00A859]">
                <QrCode size={14} />
                <span>{t.qrEngineBadge}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-[800] text-[#082545]">
                {t.qrTitle}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {t.qrDescPrefix}{restaurant.name}{t.qrDescSuffix}
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-sm font-semibold text-[#082545]">
                  <Check size={18} className="text-[#00A859]" />
                  <span>{t.qrCheck1}</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-[#082545]">
                  <Check size={18} className="text-[#00A859]" />
                  <span>{t.qrCheck2}</span>
                </div>
                <div className="flex items-center gap-3 text-sm font-semibold text-[#082545]">
                  <Check size={18} className="text-[#00A859]" />
                  <span>{t.qrCheck3}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="bg-gradient-to-br from-[#082545] to-[#123966] p-8 rounded-[32px] text-white text-center shadow-xl max-w-sm w-full relative">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md">
                  <QrCode size={36} className="text-[#00A859]" />
                </div>
                <h4 className="font-extrabold text-xl mb-1">{restaurant.name}</h4>
                <p className="text-xs text-slate-300 mb-6">{t.qrScanHint}</p>
                
                {/* Simulated QR Code Box */}
                <div className="bg-white p-4 rounded-2xl inline-block shadow-inner mb-6">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent('https://amplifygrowth.studio/demo/' + restaurant.id)}`}
                    alt="QR Code Demo"
                    className="w-44 h-44 rounded-lg mx-auto"
                  />
                </div>

                <div className="flex justify-between items-center text-xs font-bold text-slate-300 border-t border-white/10 pt-4">
                  <span>⚡ Powered by Amplify</span>
                  <span className="text-[#00A859]">{t.qrZeroCommission}</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* DEMO TAB 3: KITCHEN DASHBOARD SIMULATOR */}
        {activeTab === 'kitchen' && (
          <div className="bg-white p-6 sm:p-8 rounded-[24px] shadow-sm border border-slate-200/80 space-y-6">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div>
                <h3 className="text-xl font-bold text-[#082545] flex items-center gap-2">
                  <ChefHat className="text-[#00A859]" />
                  {t.kitchenTitle} ({restaurant.name})
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  {t.kitchenSubtitle}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-[#082545] bg-slate-50 hover:bg-slate-100 cursor-pointer">
                  <Printer size={14} />
                  {t.btnPrintSample}
                </button>
                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#E6F7EF] text-[#00A859] text-xs font-bold">
                  <Bell size={14} className="animate-bounce" />
                  {t.soundActive}
                </span>
              </div>
            </div>

            {/* Kitchen Orders Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {kitchenOrders.map(order => (
                <div 
                  key={order.id} 
                  className={`rounded-2xl border p-5 space-y-4 transition-all ${
                    order.status === 'new' 
                      ? 'border-[#00A859] bg-[#F2FBF7] shadow-md ring-2 ring-[#00A859]/20' 
                      : order.status === 'preparing'
                      ? 'border-amber-300 bg-amber-50/40'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-extrabold text-[#082545] block">{order.orderNumber}</span>
                      <span className="text-xs text-slate-500">{order.timestamp}</span>
                    </div>
                    <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                      order.status === 'new'
                        ? 'bg-[#00A859] text-white'
                        : order.status === 'preparing'
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-200 text-slate-700'
                    }`}>
                      {order.status === 'new' ? t.statusNew : order.status === 'preparing' ? t.statusPreparing : t.statusDelivered}
                    </span>
                  </div>

                  <div className="bg-white p-3 rounded-xl border border-slate-100 text-xs space-y-1">
                    <p className="font-bold text-[#082545]">{order.customerName} ({order.customerPhone})</p>
                    <p className="text-slate-600 font-medium">{t.labelLocation} <span className="font-bold text-[#00A859]">{order.tableOrAddress}</span></p>
                  </div>

                  <div className="space-y-2 border-t border-b border-slate-200/60 py-3 text-xs">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center font-semibold text-[#082545]" dir="ltr">
                        <span className="truncate text-left">{item.quantity}x {item.name}</span>
                        <span className="shrink-0 ml-2">{item.price * item.quantity} {order.currency}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-sm font-extrabold text-[#082545]">
                    <span>{t.labelTotal}</span>
                    <span className="text-[#00A859] text-base">{order.totalPrice} {order.currency}</span>
                  </div>

                  <div className="flex gap-2 pt-1">
                    {order.status === 'new' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'preparing')}
                        className="w-full bg-[#00A859] text-white text-xs font-bold py-2 rounded-xl hover:bg-[#008f4c] transition-colors cursor-pointer"
                      >
                        {t.btnStartPreparing}
                      </button>
                    )}
                    {order.status === 'preparing' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'ready')}
                        className="w-full bg-[#082545] text-white text-xs font-bold py-2 rounded-xl hover:bg-[#0f3a69] transition-colors cursor-pointer"
                      >
                        {t.btnMarkReady}
                      </button>
                    )}
                    {order.status === 'ready' && (
                      <button
                        onClick={() => updateOrderStatus(order.id, 'delivered')}
                        className="w-full bg-slate-200 text-slate-700 text-xs font-bold py-2 rounded-xl hover:bg-slate-300 transition-colors cursor-pointer"
                      >
                        {t.btnMarkDelivered}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* DEMO TAB 4: ROI & SAVINGS CALCULATOR */}
        {activeTab === 'roi' && (
          <div className="bg-white p-6 sm:p-10 rounded-[24px] shadow-sm border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#E6F7EF] text-[#00A859]">
                <Calculator size={14} />
                <span>{t.roiBadge}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-[800] text-[#082545]">
                {t.roiTitle}
              </h3>

              <p className="text-slate-600 text-sm">
                {t.roiSubtitle}
              </p>

              {/* Sliders */}
              <div className="space-y-6 pt-2">
                
                {/* Slider 1: Daily Orders */}
                <div>
                  <div className="flex justify-between items-center text-sm font-bold text-[#082545] mb-2">
                    <span>{t.sliderDailyOrders}</span>
                    <span className="text-lg text-[#00A859]">{dailyOrdersCount} {t.ordersPerDayUnit}</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={150}
                    step={5}
                    value={dailyOrdersCount}
                    onChange={(e) => setDailyOrdersCount(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#00A859]"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 font-semibold mt-1">
                    <span>5 / {t.perMonth ? t.perMonth.replace('/', '').trim() : 'day'}</span>
                    <span>150 / {t.perMonth ? t.perMonth.replace('/', '').trim() : 'day'}</span>
                  </div>
                </div>

                {/* Slider 2: Average Order Value */}
                <div>
                  <div className="flex justify-between items-center text-sm font-bold text-[#082545] mb-2">
                    <span>{t.sliderAvgValue}</span>
                    <span className="text-lg text-[#00A859]">{avgOrderValue} {restaurant.currency}</span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={400}
                    step={10}
                    value={avgOrderValue}
                    onChange={(e) => setAvgOrderValue(Number(e.target.value))}
                    className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#00A859]"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 font-semibold mt-1">
                    <span>30 {restaurant.currency}</span>
                    <span>400 {restaurant.currency}</span>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Result Card */}
            <div className="lg:col-span-6">
              <div className="bg-[#082545] text-white p-8 rounded-[32px] shadow-xl space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00A859]/20 rounded-full blur-2xl pointer-events-none"></div>

                <div className="border-b border-white/10 pb-4">
                  <span className="text-xs uppercase font-extrabold text-slate-400">{t.estMonthlyRev}</span>
                  <div className="text-2xl font-extrabold text-white mt-1">
                    {monthlyRevenue.toLocaleString()} {restaurant.currency} {t.perMonth}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-2xl">
                    <span className="text-xs font-bold text-red-300 block">{t.deliveryAppsCost}</span>
                    <span className="text-xl font-extrabold text-red-400">
                      -{Math.round(glovoCommission).toLocaleString()} {restaurant.currency}
                    </span>
                  </div>

                  <div className="bg-[#00A859]/15 border border-[#00A859]/30 p-4 rounded-2xl">
                    <span className="text-xs font-bold text-[#00A859] block">{t.amplifyCostLabel}</span>
                    <span className="text-xl font-extrabold text-white">
                      399 {restaurant.currency} {t.perMonth}
                    </span>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-[#00A859] text-white shadow-lg">
                  <span className="text-xs uppercase font-extrabold tracking-wider block opacity-90">{t.netMonthlySavingsLabel}</span>
                  <div className="text-3xl sm:text-4xl font-[800] mt-1">
                    +{netMonthlySavings.toLocaleString()} {restaurant.currency} <span className="text-sm font-normal">{t.perMonth}</span>
                  </div>
                  <p className="text-xs text-emerald-100 font-medium mt-2">
                    {t.yearlySavingsNote1}<strong className="underline">{netYearlySavings.toLocaleString()} {restaurant.currency}</strong>{t.yearlySavingsNote2}
                  </p>
                </div>

              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
