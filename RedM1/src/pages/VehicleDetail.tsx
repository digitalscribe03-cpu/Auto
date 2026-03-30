import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Car, Zap, Fuel, Battery, ArrowLeft, Check, Image as ImageIcon, Shield, Clock, ArrowRight } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Vehicle } from '../types';
import BackButton from '../components/BackButton';

export default function VehicleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchVehicle = async () => {
      if (!id) return;
      try {
        const docRef = doc(db, 'vehicles', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setVehicle({ id: docSnap.id, ...docSnap.data() } as Vehicle);
        }
      } catch (error) {
        console.error("Error fetching vehicle:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4 text-slate-900">Véhicule non trouvé</h2>
          <Link to="/vehicules" className="btn-primary">Retour aux véhicules</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container-custom">
        <BackButton to="/vehicules" label="Retour aux véhicules" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Image Gallery (2 Slots) */}
          <div className="space-y-6">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden glass bg-slate-50 border border-slate-200">
              {vehicle.images && vehicle.images[activeImage] ? (
                <img 
                  src={vehicle.images[activeImage]} 
                  alt={vehicle.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.onerror = null;
                    target.src = "https://picsum.photos/seed/car/800/600";
                  }}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-300">
                  <ImageIcon size={64} />
                  <p className="mt-4 font-bold uppercase tracking-widest text-xs">Photo principale</p>
                </div>
              )}
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[0, 1].map((idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-[4/3] rounded-2xl overflow-hidden glass bg-slate-50 flex items-center justify-center transition-all border-2 ${activeImage === idx ? 'border-primary shadow-lg' : 'border-slate-100'}`}
                >
                  {vehicle.images && vehicle.images[idx] ? (
                    <img 
                      src={vehicle.images[idx]} 
                      alt={`${vehicle.name} view ${idx + 1}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="text-slate-300 flex flex-col items-center gap-2">
                      <ImageIcon size={32} />
                      <p className="font-bold uppercase tracking-widest text-[10px]">Slot {idx + 1}</p>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Vehicle Info */}
          <div className="flex flex-col">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-primary/10 text-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest border border-primary/20 flex items-center gap-2">
                  {vehicle.type === 'Électrique' ? <Battery size={14} /> : vehicle.type === 'Hybride' ? <Zap size={14} /> : <Fuel size={14} />}
                  {vehicle.type}
                </span>
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                  Disponible immédiatement
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-display font-bold mb-4 text-slate-900 leading-tight">
                {vehicle.name}
              </h1>
              <div className="text-3xl md:text-4xl font-display font-bold text-primary">
                {vehicle.price.toLocaleString('fr-FR')} €
              </div>
            </div>

            <div className="glass p-8 rounded-3xl mb-8 border border-slate-100">
              <h3 className="text-xl font-bold mb-4 text-slate-900">Description</h3>
              <p className="text-slate-600 leading-relaxed mb-8">
                {vehicle.description}
              </p>
              
              <h3 className="text-xl font-bold mb-4 text-slate-900">Caractéristiques techniques</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vehicle.specs?.map((spec, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-700">
                    <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Check size={12} className="text-primary" />
                    </div>
                    <span className="text-sm">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <a 
                href={`https://wa.me/33756983203?text=${encodeURIComponent(`Bonjour, je souhaite acheter le véhicule : ${vehicle.name}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full text-center py-4 text-lg"
              >
                Acheter un véhicule
              </a>
              <Link to={`/devis?vehicle=${vehicle.id}`} className="btn-secondary w-full text-center py-4 text-lg">
                Demander un devis
              </Link>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Shield size={24} className="text-primary" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Garantie</p>
                  <p className="text-sm font-bold text-slate-900">2 ans inclus</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <Clock size={24} className="text-primary" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Livraison</p>
                  <p className="text-sm font-bold text-slate-900">Sous 48h</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
