import React from 'react';
import { motion } from 'framer-motion';
import BackButton from '../components/BackButton';

export default function TermsOfService() {
  return (
    <div className="pt-32 pb-20">
      <div className="container-custom">
        <BackButton />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto prose prose-invert"
        >
          <h1 className="text-4xl font-display font-bold mb-8">Conditions Générales de Vente (CGV)</h1>
          
          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. Objet</h2>
            <p className="text-slate-400">
              Les présentes conditions générales de vente (CGV) s'appliquent à toutes les prestations de location et de vente de véhicules sans permis proposées par AUTOS. F.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">2. Réservation et Devis</h2>
            <p className="text-slate-400">
              Toute demande de devis via le site autos-f.fr ne constitue pas une réservation ferme. La réservation devient effective après validation par nos services et signature du contrat de location ou de vente.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">3. Tarifs</h2>
            <p className="text-slate-400">
              Les prix de nos services sont indiqués en euros toutes taxes comprises (TTC). AUTOS. F se réserve le droit de modifier ses prix à tout moment, mais les services seront facturés sur la base des tarifs en vigueur au moment de la validation de la commande.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">4. Conditions de Location</h2>
            <p className="text-slate-400">
              Pour louer un véhicule sans permis, le locataire doit être âgé d'au moins 14 ans et être titulaire du permis AM (BSR) pour les personnes nées après le 1er janvier 1988. Une pièce d'identité et un justificatif de domicile seront demandés.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">5. Assurance</h2>
            <p className="text-slate-400">
              Tous nos véhicules en location sont couverts par une assurance responsabilité civile. Des options complémentaires peuvent être proposées lors de la signature du contrat.
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
