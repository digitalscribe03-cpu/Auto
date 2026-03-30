import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gift, Sparkles } from 'lucide-react';

export default function PromoPopup() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasSeenPromo = sessionStorage.getItem('promo-seen');
    if (!hasSeenPromo) {
      const timer = setTimeout(() => setIsVisible(true), 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    sessionStorage.setItem('promo-seen', 'true');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[1000000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl overflow-hidden"
          >
            <button 
              onClick={handleClose}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 transition-colors z-10"
            >
              <X size={24} />
            </button>

            <div className="flex flex-col md:flex-row h-full">
              <div className="w-full md:w-2/5 bg-primary p-12 flex flex-col items-center justify-center text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
                </div>
                <Gift size={64} className="mb-4 relative z-10" />
                <div className="text-4xl font-display font-bold relative z-10">-5%</div>
              </div>
              
              <div className="w-full md:w-3/5 p-12 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-[10px] mb-4">
                  <Sparkles size={14} />
                  Offre de bienvenue
                </div>
                <h3 className="text-3xl font-display font-bold text-slate-900 mb-4 leading-tight">
                  Profitez de 5% de réduction !
                </h3>
                <p className="text-slate-500 mb-8 leading-relaxed">
                  Bénéficiez d'une remise exceptionnelle de 5% sur votre premier achat de véhicule sans permis.
                </p>
                <button 
                  onClick={handleClose}
                  className="btn-primary w-full py-4"
                >
                  J'en profite maintenant
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
