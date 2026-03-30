import React from 'react';
import { motion } from 'framer-motion';
import { Search, FileText, Key, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import BackButton from '../components/BackButton';
import EditableText from '../components/EditableText';

export default function HowItWorks() {
  const steps = [
    {
      id: "how_step_1",
      title: "Recherche & Sélection",
      desc: "Explorez notre catalogue en ligne ou venez nous voir à Ivry-sur-Seine pour découvrir nos modèles essence, hybrides et électriques.",
      icon: Search
    },
    {
      id: "how_step_2",
      title: "Devis Personnalisé",
      desc: "Remplissez notre formulaire en ligne. Un conseiller vous recontacte sous 24h avec une proposition adaptée à votre budget et vos besoins.",
      icon: FileText
    },
    {
      id: "how_step_3",
      title: "Validation & Paperasse",
      desc: "Nous nous occupons de toutes les démarches administratives : immatriculation, carte grise et assurance pour que vous n'ayez rien à faire.",
      icon: CheckCircle
    },
    {
      id: "how_step_4",
      title: "Livraison & Autonomie",
      desc: "Récupérez votre véhicule en agence ou faites-vous livrer. Vous repartez avec les clés et une totale liberté de mouvement.",
      icon: Key
    }
  ];

  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="container-custom">
        <BackButton />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-slate-900">
            <EditableText id="how_title" defaultText="Comment ça marche ?" />
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            <EditableText id="how_desc" defaultText="Obtenir votre véhicule sans permis n'a jamais été aussi simple. Suivez ces 4 étapes pour retrouver votre mobilité." isTextArea />
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-3xl relative border border-slate-100 shadow-xl shadow-slate-200/50"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                <step.icon size={32} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900">
                <EditableText id={`${step.id}_title`} defaultText={step.title} />
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                <EditableText id={`${step.id}_desc`} defaultText={step.desc} isTextArea />
              </p>
              <div className="absolute top-6 right-8 text-slate-100 text-6xl font-display font-bold">0{i+1}</div>
            </motion.div>
          ))}
        </div>

        <div className="glass p-8 md:p-12 rounded-3xl bg-emerald-50/50 border-emerald-100 text-center border shadow-xl shadow-emerald-100/20">
          <h2 className="text-2xl md:text-3xl font-display font-bold mb-6 text-slate-900">
            Prêt à sauter le pas ?
          </h2>
          <p className="text-slate-600 mb-8 max-w-xl mx-auto leading-relaxed">
            Nos conseillers sont là pour répondre à toutes vos questions techniques ou administratives.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/devis" className="btn-primary">
              Demander mon devis
            </Link>
            <Link to="/contact" className="btn-secondary">
              Nous contacter
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
