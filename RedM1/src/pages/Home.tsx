import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Clock, CheckCircle, Users, Car, Mail, X, TrendingUp, Star, Image as ImageIcon, ChevronRight, Edit3 } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { db, auth } from '../lib/firebase';
import EditableText from '../components/EditableText';

export default function Home() {
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const isEditMode = searchParams.get('editMode') === 'true';

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docRef = doc(db, 'settings', 'site');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setHeroImage(docSnap.data().heroImageUrl);
        }
      } catch (error) {
        console.error("Error fetching hero image:", error);
      }
    };
    fetchSettings();
  }, []);

  const testimonials = [
    { name: "Marc D.", text: "Service impeccable ! J'ai récupéré ma voiture en 24h seulement. Équipe très pro.", rating: 5 },
    { name: "Sophie L.", text: "Enfin une solution pour ceux qui n'ont pas le permis. Les voitures sont magnifiques.", rating: 5 },
    { name: "Jean-Paul R.", text: "Accompagnement administratif au top, je n'ai rien eu à faire. Je recommande !", rating: 5 },
    { name: "Julie M.", text: "Très satisfait de mon achat. La voiture consomme très peu et est très facile à conduire.", rating: 5 },
    { name: "Antoine B.", text: "Une équipe à l'écoute qui a su me conseiller le meilleur modèle pour mes besoins.", rating: 5 }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-start pt-32 md:pt-40 overflow-hidden bg-white">
        <div className="absolute inset-0 z-0">
          {heroImage ? (
            <div className="absolute inset-0 bg-white">
              {/* Blurred background to fill gaps if image is contain */}
              <div 
                className="absolute inset-0 bg-cover bg-center blur-3xl opacity-30 scale-110"
                style={{ backgroundImage: `url(${heroImage})` }}
              />
              <img 
                src={heroImage} 
                alt="Hero Background" 
                className="w-full h-full object-contain relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 z-20 bg-gradient-to-b from-white/20 via-transparent to-white" />
            </div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-white" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-green/5 rounded-full blur-[120px]" />
            </div>
          )}
        </div>

        <div className="container-custom relative z-30">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tighter leading-[1.1] md:leading-[1] mb-6 md:mb-8 text-slate-900 drop-shadow-sm">
              <EditableText id="hero_title" defaultText="Roulez librement sans permis, en toute sécurité." />
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-slate-800 mb-8 md:mb-12 max-w-2xl leading-relaxed font-medium drop-shadow-sm bg-white/10 backdrop-blur-[2px] inline-block p-2 rounded-lg">
              <EditableText id="hero_desc" defaultText="Véhicules sans permis essence, hybride et électriques disponibles immédiatement." isTextArea />
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <Link to="/devis" className="btn-primary w-full sm:w-auto text-center">
                Demander un devis
              </Link>
              <Link to="/vehicules" className="btn-secondary w-full sm:w-auto text-center">
                Voir nos modèles
              </Link>
            </div>
            <p className="mt-8 text-sm font-bold uppercase tracking-widest text-slate-400">
              <EditableText id="hero_badge" defaultText="Ne laissez pas l'absence de permis freiner votre vie." />
            </p>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-6 md:mb-8 text-slate-900 leading-tight">
              <EditableText id="problem_title" defaultText="La mobilité ne devrait pas être un luxe." />
            </h2>
            <div className="space-y-4 md:space-y-6 inline-block text-left">
              {[
                { id: "problem_1", text: "Vous avez perdu votre permis." },
                { id: "problem_2", text: "Vous refusez de dépendre des transports." },
                { id: "problem_3", text: "Vous cherchez une solution fiable et rapide." }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 md:gap-4 text-lg md:text-xl text-slate-700">
                  <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-red-100 text-red-500 flex items-center justify-center shrink-0">
                    <X size={14} md:size={18} />
                  </div>
                  <EditableText id={item.id} defaultText={item.text} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center mb-12 md:mb-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-4 md:mb-6 text-slate-900">
            <EditableText id="solution_title" defaultText="La solution AUTOS. F" />
          </h2>
          <p className="text-xl md:text-2xl font-display font-bold text-primary italic mb-4">
            <EditableText id="solution_subtitle" defaultText="Simple. Rapide." />
          </p>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            <EditableText id="solution_desc" defaultText="Chez AUTOS. F, nous sélectionnons des véhicules sans permis modernes et sécurisés." isTextArea />
          </p>
        </div>

        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Choisissez votre modèle", desc: "Parcourez notre catalogue de véhicules neufs et d'occasion.", icon: Car },
              { title: "Demandez votre devis personnalisé", desc: "Recevez une proposition adaptée à votre budget en moins de 24h.", icon: Mail },
              { title: "Repartez autonome", desc: "Livraison rapide et accompagnement administratif complet.", icon: Zap }
            ].map((step, i) => (
              <div key={i} className="glass p-10 rounded-3xl relative group hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <step.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                <div className="absolute top-8 right-8 text-slate-100 text-6xl font-display font-bold -z-10">0{i+1}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 border-y border-slate-100 bg-slate-50/50">
        <div className="container-custom">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-10">Transparent.</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {['AIXAM', 'LIGIER', 'MICROCAR', 'CASALINI', 'CHATENET'].map((partner) => (
              <span key={partner} className="text-2xl md:text-4xl font-display font-black tracking-tighter text-slate-900">{partner}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-white overflow-hidden">
        <div className="container-custom mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-center text-slate-900">
            Ils nous font confiance
          </h2>
        </div>
        
        <div className="relative flex overflow-x-hidden">
          <motion.div 
            className="flex gap-8 py-4 px-4"
            animate={{ x: [-1920, 0] }}
            transition={{ 
              duration: 30, 
              repeat: Infinity, 
              ease: "linear" 
            }}
          >
            {[...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="glass p-8 rounded-3xl w-[350px] shrink-0 border border-slate-100 shadow-xl shadow-slate-200/50">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} size={16} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-600 mb-6 italic leading-relaxed">"{t.text}"</p>
                <div className="font-bold text-slate-900">{t.name}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section-padding bg-slate-50">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { title: "Liberté immédiate", desc: "Plus besoin d'attendre le bus ou le train.", icon: Zap },
                  { title: "Conduite légale", desc: "Solutions 100% conformes à la législation.", icon: Shield },
                  { title: "Consommation réduite", desc: "Économisez sur chaque trajet.", icon: TrendingUp },
                  { title: "Entretien simplifié", desc: "Des véhicules fiables et robustes.", icon: Clock },
                  { title: "Financement possible", desc: "Des solutions adaptées à votre budget.", icon: Users }
                ].map((benefit, i) => (
                  <div key={i} className="flex flex-col gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <CheckCircle size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-slate-900">
                        <EditableText id={`benefit_title_${i}`} defaultText={benefit.title} />
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        <EditableText id={`benefit_desc_${i}`} defaultText={benefit.desc} />
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold mb-6 md:mb-8 text-slate-900">
                <EditableText id="trust_title" defaultText="Pourquoi nous faire confiance ?" />
              </h2>
              <div className="space-y-4 md:space-y-8">
                <div className="flex items-center gap-4 md:gap-6 p-4 md:p-6 bg-white rounded-2xl md:rounded-3xl border border-slate-100 shadow-sm">
                  <div className="text-3xl md:text-4xl font-display font-bold text-primary">+200</div>
                  <div className="text-slate-600 font-bold uppercase tracking-widest text-xs md:text-sm">
                    <EditableText id="trust_stat_1" defaultText="Clients satisfaits" />
                  </div>
                </div>
                <div className="flex items-center gap-4 md:gap-6 p-4 md:p-6 bg-white rounded-2xl md:rounded-3xl border border-slate-100 shadow-sm">
                  <div className="text-3xl md:text-4xl font-display font-bold text-primary">24h</div>
                  <div className="text-slate-600 font-bold uppercase tracking-widest text-xs md:text-sm">
                    <EditableText id="trust_stat_2" defaultText="Livraison rapide en IDF" />
                  </div>
                </div>
                <div className="flex items-center gap-4 md:gap-6 p-4 md:p-6 bg-white rounded-2xl md:rounded-3xl border border-slate-100 shadow-sm">
                  <div className="text-3xl md:text-4xl font-display font-bold text-primary">100%</div>
                  <div className="text-slate-600 font-bold uppercase tracking-widest text-xs md:text-sm">
                    <EditableText id="trust_stat_3" defaultText="Accompagnement administratif" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />
        </div>
        <div className="container-custom relative z-10 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6 md:mb-8 text-white leading-tight">
            <EditableText id="final_cta_title" defaultText="Votre mobilité commence ici." />
          </h2>
          <p className="text-lg md:text-xl text-slate-400 mb-8 md:mb-12 max-w-2xl mx-auto leading-relaxed">
            <EditableText id="final_cta_desc" defaultText="Rejoignez les centaines de conducteurs qui ont retrouvé leur autonomie avec AUTOS. F." isTextArea />
          </p>
          <Link to="/devis" className="btn-primary mx-auto w-full sm:w-fit text-center">
            👉 Obtenir mon devis maintenant
          </Link>
        </div>
      </section>
    </div>
  );
}
