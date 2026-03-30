import React from 'react';
import { motion } from 'framer-motion';
import BackButton from '../components/BackButton';

export default function PrivacyPolicy() {
  return (
    <div className="pt-32 pb-20">
      <div className="container-custom">
        <BackButton />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto prose prose-invert"
        >
          <h1 className="text-4xl font-display font-bold mb-8">Politique de Confidentialité</h1>
          
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. Collecte de l'information</h2>
            <p className="text-slate-400">
              Nous recueillons des informations lorsque vous remplissez un formulaire de devis ou de contact sur notre site. Les informations recueillies incluent votre nom, adresse e-mail, numéro de téléphone et les détails relatifs à votre demande de véhicule.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">2. Utilisation des informations</h2>
            <p className="text-slate-400">
              Toutes les informations que nous recueillons auprès de vous peuvent être utilisées pour :
            </p>
            <ul className="text-slate-400 mt-4 list-disc pl-6">
              <li>Personnaliser votre expérience et répondre à vos besoins individuels</li>
              <li>Fournir un contenu publicitaire personnalisé</li>
              <li>Améliorer notre site Web</li>
              <li>Améliorer le service client et vos besoins de prise en charge</li>
              <li>Vous contacter par e-mail ou par téléphone</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">3. Confidentialité du commerce en ligne</h2>
            <p className="text-slate-400">
              Nous sommes les seuls propriétaires des informations recueillies sur ce site. Vos informations personnelles ne seront pas vendues, échangées, transférées, ou données à une autre société pour n'importe quelle raison, sans votre consentement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">4. Protection des informations</h2>
            <p className="text-slate-400">
              Nous mettons en œuvre une variété de mesures de sécurité pour préserver la sécurité de vos informations personnelles. Nous utilisons un cryptage à la pointe de la technologie pour protéger les informations sensibles transmises en ligne.
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
