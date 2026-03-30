import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook } from 'lucide-react';
import { auth } from '../lib/firebase';

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-100 pt-20 pb-10">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-8">
              <span className="text-2xl font-display font-bold text-slate-900">
                AUTOS<span className="text-primary">.</span> F
              </span>
            </Link>
            <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">
              Spécialiste du véhicule sans permis en Île-de-France. Mobilité, sécurité et liberté pour tous. Ne laissez pas l'absence de permis freiner votre vie.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-300">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-8 text-slate-900 uppercase tracking-widest text-xs">Navigation</h4>
            <ul className="space-y-4 text-slate-500">
              <li><Link to="/" className="hover:text-primary transition-colors">Accueil</Link></li>
              <li><Link to="/vehicules" className="hover:text-primary transition-colors">Nos véhicules</Link></li>
              <li><Link to="/comment-ca-marche" className="hover:text-primary transition-colors">Comment ça marche</Link></li>
              <li><Link to="/devis" className="hover:text-primary transition-colors">Devis</Link></li>
              <li><Link to="/a-propos" className="hover:text-primary transition-colors">À propos</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 text-slate-900 uppercase tracking-widest text-xs">Contact</h4>
            <ul className="space-y-6 text-slate-500">
              <li className="flex items-start gap-4">
                <MapPin size={20} className="text-primary shrink-0" />
                <span className="text-sm">88 avenue Jean Jaurès, 94200 Ivry-sur-Seine</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={20} className="text-primary shrink-0" />
                <span className="text-sm">+33756983203</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={20} className="text-primary shrink-0" />
                <span className="text-sm break-all">achatsecurisefrance@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-200 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">
          <p>© 2024 AUTOS. F - Tous droits réservés.</p>
          <div className="flex flex-wrap justify-center gap-8">
            <Link to="/cgv" className="hover:text-slate-900 transition-colors">CGV</Link>
            <Link to="/politique-confidentialite" className="hover:text-slate-900 transition-colors">Politiques de confidentialité</Link>
            <Link to="/mentions-legales" className="hover:text-slate-900 transition-colors">Mentions légales</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
