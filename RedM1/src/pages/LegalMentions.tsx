import React from 'react';
import { motion } from 'framer-motion';
import BackButton from '../components/BackButton';

export default function LegalMentions() {
  return (
    <div className="pt-32 pb-20">
      <div className="container-custom">
        <BackButton />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto prose prose-invert"
        >
          <h1 className="text-4xl font-display font-bold mb-8">Mentions Légales</h1>
          
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. Présentation du site</h2>
            <p className="text-slate-400">
              En vertu de l'article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique, il est précisé aux utilisateurs du site autos-f.fr l'identité des différents intervenants dans le cadre de sa réalisation et de son suivi :
            </p>
            <ul className="text-slate-400 mt-4 list-disc pl-6">
              <li><strong>Propriétaire :</strong> AUTOS. F – 88 avenue Jean Jaurès, 94200 Ivry-sur-Seine</li>
              <li><strong>Responsable publication :</strong> Direction AUTOS. F</li>
              <li><strong>Hébergeur :</strong> Google Cloud Platform</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">2. Conditions générales d’utilisation du site</h2>
            <p className="text-slate-400">
              L’utilisation du site autos-f.fr implique l’acceptation pleine et entière des conditions générales d’utilisation ci-après décrites. Ces conditions d’utilisation sont susceptibles d’être modifiées ou complétées à tout moment.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">3. Description des services fournis</h2>
            <p className="text-slate-400">
              Le site autos-f.fr a pour objet de fournir une information concernant l’ensemble des activités de la société. AUTOS. F s’efforce de fournir sur le site des informations aussi précises que possible.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">4. Propriété intellectuelle</h2>
            <p className="text-slate-400">
              AUTOS. F est propriétaire des droits de propriété intellectuelle ou détient les droits d’usage sur tous les éléments accessibles sur le site, notamment les textes, images, graphismes, logo, icônes, sons, logiciels.
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
