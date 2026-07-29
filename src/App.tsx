import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InteractivePreview } from './components/InteractivePreview';
import { RestaurantConfigurator } from './components/RestaurantConfigurator';
import { ArchitectureSteps } from './components/ArchitectureSteps';
import { PricingSection } from './components/PricingSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { WhatsAppOrderModal } from './components/WhatsAppOrderModal';
import { Language, RestaurantConfig, CartItem } from './types';
import { RESTAURANT_PRESETS } from './data/presetData';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('FR');
  const [currentRestaurant, setCurrentRestaurant] = useState<RestaurantConfig>(RESTAURANT_PRESETS[0]);
  
  // WhatsApp Order Modal State
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [modalCart, setModalCart] = useState<CartItem[]>([]);
  const [modalTotal, setModalTotal] = useState(0);

  const handleOpenWhatsAppModal = (cart: CartItem[], total: number) => {
    setModalCart(cart);
    setModalTotal(total);
    setIsWhatsAppModalOpen(true);
  };

  const handleScrollToPricing = () => {
    const el = document.getElementById('pricing');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToDemo = () => {
    const el = document.getElementById('demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#FAFAFA] text-[#082545] selection:bg-[#E6F7EF] selection:text-[#00A859]">
      
      {/* 1. Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        onOpenDemo={handleScrollToDemo}
        accentColor={currentRestaurant.primaryColor || '#00A859'}
      />

      {/* 2. Hero Section */}
      <Hero
        currentLang={currentLang}
        restaurant={currentRestaurant}
        onOpenDemo={handleScrollToDemo}
        onScrollToPricing={handleScrollToPricing}
        accentColor={currentRestaurant.primaryColor || '#00A859'}
      />

      {/* 3. Architecture Pipeline (4 Steps) */}
      <ArchitectureSteps
        currentLang={currentLang}
        accentColor={currentRestaurant.primaryColor || '#00A859'}
      />

      {/* 4. Interactive Product Preview */}
      <InteractivePreview
        currentLang={currentLang}
        restaurant={currentRestaurant}
        onOpenWhatsAppModal={handleOpenWhatsAppModal}
        accentColor={currentRestaurant.primaryColor || '#00A859'}
      />

      {/* 5. Sector & Restaurant Customizer */}
      <RestaurantConfigurator
        currentLang={currentLang}
        currentRestaurant={currentRestaurant}
        onSelectRestaurant={setCurrentRestaurant}
        accentColor={currentRestaurant.primaryColor || '#00A859'}
      />

      {/* 6. Pricing & Dark Navy Recommendation Block */}
      <PricingSection
        currentLang={currentLang}
        restaurant={currentRestaurant}
        onOpenDemo={handleScrollToDemo}
        accentColor={currentRestaurant.primaryColor || '#00A859'}
      />

      {/* 7. FAQ Accordion */}
      <FAQSection
        currentLang={currentLang}
        accentColor={currentRestaurant.primaryColor || '#00A859'}
      />

      {/* 8. Footer */}
      <Footer
        currentLang={currentLang}
        accentColor={currentRestaurant.primaryColor || '#00A859'}
      />

      {/* WhatsApp Simulated Order Modal */}
      <WhatsAppOrderModal
        isOpen={isWhatsAppModalOpen}
        onClose={() => setIsWhatsAppModalOpen(false)}
        cart={modalCart}
        total={modalTotal}
        restaurant={currentRestaurant}
        accentColor={currentRestaurant.primaryColor || '#00A859'}
        currentLang={currentLang}
      />

    </div>
  );
}
