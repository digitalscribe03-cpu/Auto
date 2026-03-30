import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Car, Zap, Fuel, Battery, ArrowRight, Image as ImageIcon, Shield, Layout, ArrowLeft } from 'lucide-react';
import { collection, query, where, getDocs, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Vehicle } from '../types';
import BackButton from '../components/BackButton';
import EditableText from '../components/EditableText';

export default function Vehicles() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        // Fetch all vehicles and filter in memory to be robust against missing isVisible field
        const querySnapshot = await getDocs(collection(db, 'vehicles'));
        const data = querySnapshot.docs
          .map(doc => ({ id: doc.id, ...doc.data() } as Vehicle))
          .filter(v => v.isVisible !== false); // Show if true or undefined (default)
        setVehicles(data);
      } catch (error) {
        console.error("Error fetching vehicles:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Électrique': return <Battery size={16} />;
      case 'Hybride': return <Zap size={16} />;
      default: return <Fuel size={16} />;
    }
  };

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container-custom">
        <BackButton />
        <div className="mb-10 md:mb-16">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4 md:mb-6 text-slate-900">
            <EditableText id="vehicles_title" defaultText="Nos Véhicules" />
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-slate-600 max-w-2xl leading-relaxed">
            <EditableText id="vehicles_desc" defaultText="Découvrez notre sélection de voitures sans permis. Essence, Hybride ou Électrique : trouvez le modèle qui vous correspond." isTextArea />
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="glass h-[500px] rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {vehicles.map((vehicle) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass rounded-3xl overflow-hidden group hover:border-primary/50 transition-all duration-500 hover:shadow-2xl"
              >
                <div className="block">
                  <Link to={`/vehicules/${vehicle.id}`} className="relative aspect-[4/3] overflow-hidden bg-slate-50 block">
                    {/* Primary Image */}
                    {vehicle.images && vehicle.images[0] ? (
                        <img 
                          src={vehicle.images[0]} 
                          alt={vehicle.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.onerror = null; // prevent infinite loop
                            target.src = "https://picsum.photos/seed/car/800/600"; // Fallback
                          }}
                        />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-slate-300 h-full justify-center">
                        <ImageIcon size={48} />
                        <span className="text-xs uppercase tracking-widest">Photo 1</span>
                      </div>
                    )}
                    
                    <div className="absolute top-4 right-4">
                      <span className="bg-white/90 backdrop-blur-md text-slate-900 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg flex items-center gap-2 border border-slate-200">
                        {getTypeIcon(vehicle.type)}
                        {vehicle.type}
                      </span>
                    </div>
                  </Link>
                  
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-bold text-slate-900">{vehicle.name}</h3>
                      <div className="text-2xl font-display font-bold text-primary">
                        {vehicle.price.toLocaleString()} €
                      </div>
                    </div>
                    
                    <p className="text-slate-600 text-sm mb-8 line-clamp-2">
                      {vehicle.description}
                    </p>

                    <div className="flex items-center justify-between mb-8">
                      <div className="flex gap-2">
                        {/* Visual representation of 2 mandatory image slots */}
                        <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${vehicle.images && vehicle.images[0] ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-slate-50 border-slate-200 text-slate-300'}`}>
                          <ImageIcon size={16} />
                        </div>
                        <div className={`w-10 h-10 rounded-lg border flex items-center justify-center ${vehicle.images && vehicle.images[1] ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-slate-50 border-slate-200 text-slate-300'}`}>
                          <ImageIcon size={16} />
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-slate-400 text-xs font-bold uppercase tracking-widest">
                        <Shield size={14} className="text-primary" />
                        Garantie
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <a 
                        href={`https://wa.me/33756983203?text=${encodeURIComponent(`Bonjour, je suis intéressé par le véhicule : ${vehicle.name}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary w-full !py-3 flex items-center justify-center gap-2"
                      >
                        Acheter un véhicule
                      </a>
                      <Link 
                        to={`/devis?vehicle=${encodeURIComponent(vehicle.id)}`}
                        className="btn-secondary w-full !py-3 flex items-center justify-center gap-2"
                      >
                        Demander un devis
                      </Link>
                      <Link 
                        to={`/vehicules/${vehicle.id}`}
                        className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-primary transition-colors mt-2"
                      >
                        Voir les détails <ArrowRight size={14} className="inline ml-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Empty Slots */}
            {Array.from({ length: Math.max(0, 6 - vehicles.length) }).map((_, i) => (
              <div 
                key={`empty-${i}`}
                className="glass rounded-3xl overflow-hidden border-dashed border-2 border-slate-200 flex flex-col items-center justify-center p-12 text-slate-300 min-h-[400px]"
              >
                <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center mb-6">
                  <Car size={40} />
                </div>
                <p className="text-sm font-bold uppercase tracking-widest text-slate-400">Emplacement disponible</p>
                <p className="text-xs text-slate-300 mt-2">Bientôt un nouveau véhicule</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
