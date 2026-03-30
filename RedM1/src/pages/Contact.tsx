import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react';
import BackButton from '../components/BackButton';
import EditableText from '../components/EditableText';

export default function Contact() {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BackButton />
        <div className="mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-slate-900">
            <EditableText id="contact_title" defaultText="Contactez-nous" />
          </h1>
          <p className="text-base md:text-xl text-slate-600 max-w-2xl leading-relaxed">
            <EditableText id="contact_desc" defaultText="Une question ? Un projet ? Notre équipe est à votre écoute pour vous accompagner dans votre mobilité." isTextArea />
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="glass p-8 md:p-10 rounded-3xl group hover:border-primary/50 transition-all border border-slate-100 shadow-xl shadow-slate-200/50">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
              <Phone size={28} />
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-2 text-slate-900">
              Téléphone
            </h3>
            <p className="text-xl md:text-2xl font-display font-bold mb-4 text-slate-900">
              +33756983203
            </p>
            <p className="text-slate-500 text-sm">
              Appel gratuit, du lundi au samedi.
            </p>
          </div>

          <div className="glass p-8 md:p-10 rounded-3xl group hover:border-primary/50 transition-all border border-slate-100 shadow-xl shadow-slate-200/50">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
              <Mail size={28} />
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-2 text-slate-900">
              Email
            </h3>
            <p className="text-base md:text-lg font-display font-bold mb-4 break-all text-slate-900">
              achatsecurisefrance@gmail.com
            </p>
            <p className="text-slate-500 text-sm">
              Réponse garantie sous 24h ouvrées.
            </p>
          </div>

          <div className="glass p-8 md:p-10 rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50">
            <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-white mb-6">
              <Clock size={28} />
            </div>
            <h3 className="text-lg md:text-xl font-bold mb-2 text-slate-900">
              Horaires
            </h3>
            <div className="space-y-1 text-slate-600 font-medium">
              <p>Lun - Ven : 09h00 - 19h00</p>
              <p>Samedi : 10h00 - 18h00</p>
              <p>Dimanche : Fermé</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-auto lg:h-[500px]">
          <div className="glass p-8 md:p-10 rounded-3xl flex flex-col justify-between border border-slate-100 shadow-xl shadow-slate-200/50">
            <div>
              <h3 className="text-2xl md:text-3xl font-display font-bold mb-6 text-slate-900">
                Notre Garage
              </h3>
              <div className="flex items-start gap-4 mb-8">
                <MapPin className="text-primary mt-1 flex-shrink-0" />
                <div className="text-lg md:text-xl text-slate-600 leading-relaxed">
                  88 avenue Jean Jaurès,<br />94200 Ivry-sur-Seine
                </div>
              </div>
            </div>
            <a 
              href="https://www.google.com/maps/search/?api=1&query=88+avenue+Jean+Jaurès+94200+Ivry-sur-Seine" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-secondary w-full sm:w-fit"
            >
              Ouvrir dans Google Maps <ExternalLink size={18} className="inline ml-2" />
            </a>
          </div>
          
          <div className="glass rounded-3xl overflow-hidden relative h-[300px] lg:h-full border border-slate-200 shadow-xl shadow-slate-200/50">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2627.142247264371!2d2.385314715672545!3d48.8125869792828!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e673b9e5967735%3A0x6d8f8a1e2f8f8a1e!2s88%20Av.%20Jean%20Jaur%C3%A8s%2C%2094200%20Ivry-sur-Seine!5e0!3m2!1sfr!2sfr!4v1645690000000!5m2!1sfr!2sfr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
