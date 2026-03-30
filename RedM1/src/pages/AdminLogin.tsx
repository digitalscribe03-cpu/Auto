import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Car, LogIn } from 'lucide-react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/firebase';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate('/admin/dashboard');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const normalizedEmail = email.trim().toLowerCase();
    const isMasterEmail = normalizedEmail === 'admin@autos-f.fr' || normalizedEmail === 'digitalscribe03@gmail.com';
    // Accept both "AutosF2024 !" and "AutosF2024!" to be robust
    const isMasterPass = password === 'AutosF2024 !' || password === 'AutosF2024!';
    
    const targetEmail = isMasterEmail ? normalizedEmail : normalizedEmail;

    try {
      if (isMasterEmail && isMasterPass) {
        // Try the exact password with space first
        try {
          await signInWithEmailAndPassword(auth, targetEmail, 'AutosF2024 !');
          navigate('/admin/dashboard');
          return;
        } catch (err1: any) {
          // If failed, try without space
          try {
            await signInWithEmailAndPassword(auth, targetEmail, 'AutosF2024!');
            navigate('/admin/dashboard');
            return;
          } catch (err2: any) {
            // If both failed, try to create the account with the master password
            try {
              await createUserWithEmailAndPassword(auth, targetEmail, 'AutosF2024 !');
              navigate('/admin/dashboard');
              return;
            } catch (createErr: any) {
              console.error("Auto-setup failed:", createErr.code);
              if (createErr.code === 'auth/email-already-in-use') {
                setError('Identifiants incorrects. Le compte existe mais le mot de passe ne correspond pas.');
              } else {
                setError(`Erreur d'accès: ${createErr.message}`);
              }
              setLoading(false);
              return;
            }
          }
        }
      } else {
        // Standard login for other users
        await signInWithEmailAndPassword(auth, targetEmail, password);
        navigate('/admin/dashboard');
      }
    } catch (err: any) {
      console.error("Login error:", err.code, err.message);
      setError('Identifiants invalides.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-bg">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-green/5 rounded-full blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full glass p-10 rounded-3xl relative z-10"
      >
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 bg-primary-green rounded-2xl flex items-center justify-center text-white">
            <Lock size={32} />
          </div>
        </div>

        <div className="text-center mb-10">
          <h1 className="text-3xl font-display font-bold mb-2 text-slate-900">Accès Admin</h1>
          <p className="text-slate-500">Connectez-vous pour gérer AUTOS. F</p>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl mb-6 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email</label>
            <input 
              required
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-primary-green outline-none transition-colors text-slate-900"
              placeholder="admin@autos-f.fr"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Mot de passe</label>
            <input 
              required
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:border-primary-green outline-none transition-colors text-slate-900"
              placeholder="••••••••"
            />
          </div>

          <button 
            disabled={loading}
            type="submit" 
            className="btn-primary w-full py-4 disabled:opacity-50"
          >
            {loading ? "Connexion..." : "Se connecter"} <LogIn size={20} />
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => navigate('/')}
            className="text-slate-400 hover:text-slate-600 text-sm transition-colors"
          >
            Retour au site public
          </button>
        </div>
      </motion.div>
    </div>
  );
}
