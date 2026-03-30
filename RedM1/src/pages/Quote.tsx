import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, Car, Shield, Clock, ArrowRight, ArrowLeft, User, MapPin, CreditCard } from 'lucide-react';
import { collection, addDoc, getDocs, query, where } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Vehicle, QuoteRequest } from '../types';
import BackButton from '../components/BackButton';

export default function Quote() {
  const [searchParams] = useSearchParams();
  const vehicleId = searchParams.get('vehicle');
  
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    civility: 'Monsieur' as 'Monsieur' | 'Madame',
    lastName: '',
    firstName: '',
    birthDate: '',
    email: '',
    phone: '',
    whatsapp: '',
    address: '',
    vehicleId: vehicleId || '',
    paymentMethod: 'Virement bancaire' as 'Virement bancaire' | 'Prélèvement par carte',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'vehicles'));
        const data = querySnapshot.docs
          .map(doc => ({ id: doc.id, ...doc.data() } as Vehicle))
          .filter(v => v.isVisible !== false);
        setVehicles(data);
      } catch (error) {
        console.error("Error fetching vehicles:", error);
      }
    };
    fetchVehicles();
  }, []);

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      nextStep();
      return;
    }

    setIsSubmitting(true);
    
    try {
      await addDoc(collection(db, 'quotes'), {
        ...formData,
        vehicleName: formData.vehicleId || 'Non spécifié',
        status: 'Nouveau',
        createdAt: Date.now()
      });
      
      setIsSuccess(true);
    } catch (error) {
      console.error("Error submitting quote:", error);
      alert("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 bg-white">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass p-8 md:p-12 rounded-3xl text-center border border-slate-100"
        >
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle size={40} className="text-emerald-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-slate-900">
            Commande validée !
          </h2>
          <p className="text-slate-600 mb-8">
            Merci. Votre demande a été enregistrée avec succès. Un conseiller vous contactera sous 24h pour finaliser les détails.
          </p>
          <button 
            onClick={() => { setIsSuccess(false); setStep(1); }}
            className="btn-secondary w-full"
          >
            Retour au formulaire
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container-custom">
        <BackButton />
        
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4 md:mb-6 text-slate-900 leading-tight">
              Finalisez votre commande
            </h1>
            <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Remplissez les informations ci-dessous pour valider votre demande de véhicule.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-between mb-4">
              {[1, 2, 3].map((s) => (
                <div 
                  key={s}
                  className={`flex flex-col items-center gap-2 transition-all duration-500 ${step >= s ? 'text-primary' : 'text-slate-300'}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-all duration-500 ${step >= s ? 'bg-primary/10 border-primary' : 'bg-white border-slate-200'}`}>
                    {step > s ? <CheckCircle size={20} /> : s}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest">
                    {s === 1 ? 'Identité' : s === 2 ? 'Adresse' : 'Paiement'}
                  </span>
                </div>
              ))}
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: '33.33%' }}
                animate={{ width: `${(step / 3) * 100}%` }}
                className="h-full bg-primary"
              />
            </div>
            <div className="text-center mt-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
              Étape {step} / 3
            </div>
          </div>

          <div className="glass p-8 md:p-12 rounded-[40px] border border-slate-100 shadow-2xl shadow-slate-200/50">
            <form onSubmit={handleSubmit} className="space-y-8">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                      <User className="text-primary" />
                      <h3 className="text-xl font-bold text-slate-900">Civilité et identité (obligatoire pour carte grise)</h3>
                    </div>

                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block">Civilité *</label>
                      <div className="flex gap-8">
                        {['Monsieur', 'Madame'].map((c) => (
                          <label key={c} className="flex items-center gap-3 cursor-pointer group">
                            <input 
                              type="radio"
                              name="civility"
                              checked={formData.civility === c}
                              onChange={() => setFormData({...formData, civility: c as any})}
                              className="w-5 h-5 border-2 border-slate-300 rounded-full checked:border-primary checked:bg-primary transition-all appearance-none cursor-pointer"
                            />
                            <span className="text-slate-700 font-medium group-hover:text-primary transition-colors">{c}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Nom de naissance *</label>
                        <input 
                          required
                          type="text"
                          value={formData.lastName}
                          onChange={e => setFormData({...formData, lastName: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors text-slate-900"
                          placeholder="DUPONT"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Prénom(s) *</label>
                        <input 
                          required
                          type="text"
                          value={formData.firstName}
                          onChange={e => setFormData({...formData, firstName: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors text-slate-900"
                          placeholder="Jean"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Date de naissance (jj/mm/aaaa) *</label>
                        <input 
                          required
                          type="text"
                          value={formData.birthDate}
                          onChange={e => setFormData({...formData, birthDate: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors text-slate-900"
                          placeholder="01/01/1990"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Email *</label>
                        <input 
                          required
                          type="email"
                          value={formData.email}
                          onChange={e => setFormData({...formData, email: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors text-slate-900"
                          placeholder="jean@exemple.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Téléphone portable *</label>
                        <input 
                          required
                          type="tel"
                          value={formData.phone}
                          onChange={e => setFormData({...formData, phone: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors text-slate-900"
                          placeholder="06 00 00 00 00"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Numéro WhatsApp</label>
                        <input 
                          type="tel"
                          value={formData.whatsapp}
                          onChange={e => setFormData({...formData, whatsapp: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors text-slate-900"
                          placeholder="06 00 00 00 00"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block">Modèle de véhicule choisi *</label>
                      <div className="relative">
                        <select 
                          required
                          value={formData.vehicleId}
                          onChange={e => setFormData({...formData, vehicleId: e.target.value})}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 focus:border-primary outline-none transition-colors appearance-none text-slate-900 font-bold cursor-pointer"
                        >
                          <option value="" className="bg-white">Choisir un modèle</option>
                          {['AIXAM', 'LIGIER', 'MICROCAR', 'CASALINI', 'Autre'].map((brand) => (
                            <option key={brand} value={brand} className="bg-white">
                              {brand}
                            </option>
                          ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                          <Car size={20} />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                      <MapPin className="text-primary" />
                      <h3 className="text-xl font-bold text-slate-900">Adresse (facturation et livraison par défaut)</h3>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Adresse complète *</label>
                      <textarea 
                        required
                        rows={4}
                        value={formData.address}
                        onChange={e => setFormData({...formData, address: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors resize-none text-slate-900"
                        placeholder="Numéro, rue, code postal, ville..."
                      />
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
                      <CreditCard className="text-primary" />
                      <h3 className="text-xl font-bold text-slate-900">Paiement</h3>
                    </div>

                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block">Mode de paiement souhaité *</label>
                      <div className="flex flex-col gap-4">
                        {['Virement bancaire', 'Prélèvement par carte'].map((m) => (
                          <label key={m} className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${formData.paymentMethod === m ? 'border-primary bg-primary/5' : 'border-slate-100 hover:border-slate-200'}`}>
                            <input 
                              type="radio"
                              name="paymentMethod"
                              checked={formData.paymentMethod === m}
                              onChange={() => setFormData({...formData, paymentMethod: m as any})}
                              className="w-5 h-5 border-2 border-slate-300 rounded-full checked:border-primary checked:bg-primary transition-all appearance-none cursor-pointer"
                            />
                            <span className="text-slate-900 font-bold">{m}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Commentaires / demandes spéciales (optionnel)</label>
                      <textarea 
                        rows={4}
                        value={formData.message}
                        onChange={e => setFormData({...formData, message: e.target.value})}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors resize-none text-slate-900"
                        placeholder="ex. : couleur précise, reprise véhicule, accessoires, date livraison souhaitée…"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-col sm:flex-row gap-4 pt-8">
                {step > 1 && (
                  <button 
                    type="button"
                    onClick={prevStep}
                    className="btn-secondary flex-1 py-4"
                  >
                    <ArrowLeft size={20} className="mr-2" /> Précédent
                  </button>
                )}
                <button 
                  disabled={isSubmitting}
                  type="submit" 
                  className="btn-primary flex-[2] py-4 text-lg"
                >
                  {isSubmitting ? "Envoi en cours..." : step < 3 ? "Continuer" : "VALIDER MA COMMANDE"} 
                  {step < 3 ? <ArrowRight size={20} className="ml-2" /> : <Send size={20} className="ml-2" />}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
