import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Car, LayoutDashboard } from 'lucide-react';
import { cn } from '../lib/utils';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/firebase';
import EditableText from './EditableText';

const navLinks = [
  { name: 'Accueil', href: '/' },
  { name: 'Nos véhicules', href: '/vehicules' },
  { name: 'Comment ça marche', href: '/comment-ca-marche' },
  { name: 'Devis', href: '/devis' },
  { name: 'À propos', href: '/a-propos' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    setIsOpen(false);
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAdmin(!!user);
    });
    return () => unsubscribe();
  }, [location]);

  if (location.pathname.startsWith('/admin/dashboard')) return null;

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 transition-all duration-500 z-[999999]",
        (scrolled || isOpen) ? "bg-white shadow-lg h-20" : "bg-transparent h-24"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between h-full items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-xl md:text-2xl font-display font-bold tracking-tighter text-slate-900">
              AUTOS<span className="text-primary">.</span> F
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-sm font-bold uppercase tracking-widest transition-colors hover:text-primary",
                  location.pathname === link.href ? "text-primary" : "text-slate-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center gap-4">
              <Link to="/devis" className="btn-primary !py-2 !px-6 !text-sm">
                Demander un devis
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-900 hover:text-primary transition-colors relative z-[100001]"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[1000000] md:hidden flex flex-col p-8 pt-28 shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-2xl font-display font-bold block py-4 border-b border-slate-100",
                    location.pathname === link.href ? "text-primary" : "text-slate-900"
                  )}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="mt-12">
              <Link 
                to="/devis" 
                onClick={() => setIsOpen(false)}
                className="btn-primary w-full text-lg py-5"
              >
                Demander un devis
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
