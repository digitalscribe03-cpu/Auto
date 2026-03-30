import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Car, Shield, Users } from 'lucide-react';
import BackButton from '../components/BackButton';
import EditableText from '../components/EditableText';

export default function About() {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BackButton />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-8 text-slate-900">
              <EditableText id="about_title" defaultText="À propos de AUTOS. F" />
            </h1>
            <div className="space-y-6 text-base md:text-xl text-slate-600 leading-relaxed">
              <p>
                <EditableText id="about_p1" defaultText="Situé au cœur d'Ivry-sur-Seine, AUTOS. F est le spécialiste de référence du véhicule sans permis en Île-de-France." isTextArea />
              </p>
              <p>
                <EditableText id="about_p2" defaultText="Notre mission est simple : redonner de la mobilité et de l'autonomie à ceux qui ne possèdent pas ou plus le permis de conduire, sans jamais faire de compromis sur la sécurité ou le style." isTextArea />
              </p>
            </div>
          </div>
          <div className="glass aspect-video rounded-3xl flex items-center justify-center relative overflow-hidden border border-slate-100">
             <div className="absolute inset-0 bg-primary/5 animate-pulse" />
             <Car size={120} className="text-primary/20" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {[
            { title: "Expertise VSP", desc: "Une connaissance pointue de toutes les marques leaders du marché.", icon: Car },
            { title: "Conseil personnalisé", desc: "Nous vous aidons à choisir le modèle adapté à vos besoins réels.", icon: Users },
            { title: "Accompagnement", desc: "Gestion complète de l'immatriculation et du financement.", icon: Shield }
          ].map((item, i) => (
            <div key={i} className="glass p-8 md:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50">
              <div className="text-primary mb-6">
                <item.icon size={40} />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 text-slate-900">
                {item.title}
              </h3>
              <p className="text-slate-500 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="glass p-8 md:p-12 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl md:text-3xl font-display font-bold mb-8 text-slate-900">Où nous trouver ?</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-primary mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-900">Adresse</h4>
                    <p className="text-slate-500">
                      88 avenue Jean Jaurès, 94200 Ivry-sur-Seine
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-primary mt-1 shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-900">Horaires</h4>
                    <p className="text-slate-500">
                      Lundi - Vendredi : 9h00 - 19h00
                    </p>
                    <p className="text-slate-500">
                      Samedi : 10h00 - 18h00
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl md:text-3xl font-display font-bold mb-8 text-slate-900">Contact direct</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <Phone size={20} />
                  </div>
                  <span className="text-lg md:text-xl font-bold text-slate-900">
                    +33756983203
                  </span>
                </div>
                <div className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <Mail size={20} />
                  </div>
                  <span className="text-lg md:text-xl font-bold break-all text-slate-900">
                    achatsecurisefrance@gmail.com
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
