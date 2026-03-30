import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Car, 
  FileText, 
  Plus, 
  X,
  LogOut, 
  Eye, 
  Trash2, 
  Edit, 
  CheckCircle, 
  Clock, 
  Download,
  Search,
  ChevronRight,
  TrendingUp,
  Users,
  Menu as MenuIcon,
  Image as ImageIcon,
  Upload
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, query, getDocs, doc, deleteDoc, updateDoc, orderBy, setDoc, getDoc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { auth, db } from '../lib/firebase';
import { Vehicle, QuoteRequest } from '../types';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'stats' | 'vehicles' | 'quotes' | 'settings'>('stats');
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [heroImageUrl, setHeroImageUrl] = useState('');
  const [heroImageFile, setHeroImageFile] = useState<File | null>(null);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch vehicles without strict ordering if it fails
      let vDocs;
      try {
        const vSnap = await getDocs(query(collection(db, 'vehicles'), orderBy('createdAt', 'desc')));
        vDocs = vSnap.docs;
      } catch (e) {
        console.warn("Ordering vehicles failed, falling back to unordered fetch", e);
        const vSnap = await getDocs(collection(db, 'vehicles'));
        vDocs = vSnap.docs;
      }
      
      // Fetch quotes
      let qDocs;
      try {
        const qSnap = await getDocs(query(collection(db, 'quotes'), orderBy('createdAt', 'desc')));
        qDocs = qSnap.docs;
      } catch (e) {
        console.warn("Ordering quotes failed, falling back to unordered fetch", e);
        const qSnap = await getDocs(collection(db, 'quotes'));
        qDocs = qSnap.docs;
      }

      const sSnap = await getDoc(doc(db, 'settings', 'site'));
      
      setVehicles(vDocs.map(d => ({ id: d.id, ...d.data() } as Vehicle)));
      setQuotes(qDocs.map(d => ({ id: d.id, ...d.data() } as QuoteRequest)));
      if (sSnap.exists()) {
        setHeroImageUrl(sSnap.data().heroImageUrl || '');
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async () => {
    setIsSavingSettings(true);
    try {
      let finalUrl = heroImageUrl;

      if (heroImageFile) {
        // Handle file upload (Base64 for simplicity as per existing pattern)
        const reader = new FileReader();
        const uploadPromise = new Promise((resolve, reject) => {
          reader.onload = (e) => resolve(e.target?.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(heroImageFile);
        });
        finalUrl = await uploadPromise as string;
      }

      await setDoc(doc(db, 'settings', 'site'), {
        heroImageUrl: finalUrl
      }, { merge: true });
      setHeroImageUrl(finalUrl);
      setHeroImageFile(null);
      alert("Paramètres enregistrés avec succès !");
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("Erreur lors de l'enregistrement.");
    } finally {
      setIsSavingSettings(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  const handleDeleteVehicle = async (id: string) => {
    if (window.confirm("Supprimer ce véhicule ?")) {
      try {
        await deleteDoc(doc(db, 'vehicles', id));
        setVehicles(prev => prev.filter(v => v.id !== id));
        alert("Véhicule supprimé.");
      } catch (error) {
        console.error("Error deleting vehicle:", error);
        alert("Erreur lors de la suppression.");
      }
    }
  };

  const handleDeleteQuote = async (id: string) => {
    if (window.confirm("Supprimer cette demande de devis ?")) {
      try {
        await deleteDoc(doc(db, 'quotes', id));
        setQuotes(prev => prev.filter(q => q.id !== id));
        if (selectedQuote?.id === id) setSelectedQuote(null);
        alert("Demande supprimée.");
      } catch (error) {
        console.error("Error deleting quote:", error);
        alert("Erreur lors de la suppression.");
      }
    }
  };

  const toggleVisibility = async (vehicle: Vehicle) => {
    await updateDoc(doc(db, 'vehicles', vehicle.id), {
      isVisible: !vehicle.isVisible
    });
    fetchData();
  };

  const updateQuoteStatus = async (id: string, status: QuoteRequest['status']) => {
    await updateDoc(doc(db, 'quotes', id), { status });
    fetchData();
  };

  const exportQuotesCSV = () => {
    const headers = ['Date', 'Civilité', 'Nom', 'Prénom', 'Email', 'Téléphone', 'WhatsApp', 'Adresse', 'Véhicule', 'Paiement', 'Statut'];
    const rows = quotes.map(q => [
      format(q.createdAt, 'dd/MM/yyyy HH:mm'),
      q.civility,
      q.lastName,
      q.firstName,
      q.email,
      q.phone,
      q.whatsapp || '',
      q.address,
      q.vehicleName,
      q.paymentMethod,
      q.status
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n"
      + rows.map(e => e.join(",")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `devis_autos_f_${format(new Date(), 'yyyy-MM-dd')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);

  const runDiagnostic = () => {
    const issues = [];
    vehicles.forEach(v => {
      if (!v.images || v.images.length < 2 || v.images.some(img => !img || img === '')) {
        issues.push(`Véhicule "${v.name}" : Photos manquantes ou invalides.`);
      }
      if (v.isVisible === false) {
        issues.push(`Véhicule "${v.name}" : Masqué du public.`);
      }
    });
    
    if (issues.length === 0) {
      alert("Diagnostic terminé : Aucune anomalie détectée. Si les photos ne s'affichent toujours pas, vérifiez les règles de sécurité Firebase Storage (allow read: if true;).");
    } else {
      alert("Anomalies détectées :\n\n" + issues.join('\n'));
    }
  };

  const SidebarContent = () => (
    <>
      <div className="flex items-center gap-2 mb-12">
        <span className="text-lg font-display font-bold text-white">ADMIN<span className="text-primary-green">.</span> F</span>
      </div>

      <nav className="space-y-2 flex-grow">
        <button 
          onClick={() => { setActiveTab('stats'); setIsSidebarOpen(false); }}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'stats' ? 'bg-primary-green text-white font-bold shadow-lg shadow-primary-green/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
        >
          <LayoutDashboard size={20} /> Tableau de bord
        </button>
        <button 
          onClick={() => { setActiveTab('vehicles'); setIsSidebarOpen(false); }}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'vehicles' ? 'bg-primary-green text-white font-bold shadow-lg shadow-primary-green/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
        >
          <Car size={20} /> Véhicules
        </button>
        <button 
          onClick={runDiagnostic}
          className="w-full flex items-center gap-3 px-4 py-3 text-amber-500 hover:bg-white/5 rounded-xl transition-all text-sm font-bold"
        >
          <Search size={20} /> Lancer Diagnostic
        </button>
        <Link 
          to="/admin/vehicles/new"
          className="w-full flex items-center gap-3 px-4 py-3 bg-primary-green/10 text-primary-green hover:bg-primary-green/20 rounded-xl transition-all text-sm font-bold border border-primary-green/20"
        >
          <Plus size={20} /> Ajouter un véhicule
        </Link>
        <button 
          onClick={() => { setActiveTab('quotes'); setIsSidebarOpen(false); }}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'quotes' ? 'bg-primary-green text-white font-bold shadow-lg shadow-primary-green/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
        >
          <FileText size={20} /> Devis
        </button>
        <button 
          onClick={() => { setActiveTab('settings'); setIsSidebarOpen(false); }}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'settings' ? 'bg-primary-green text-white font-bold shadow-lg shadow-primary-green/20' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}
        >
          <ImageIcon size={20} /> Paramètres
        </button>
        <a 
          href="/?editMode=true"
          target="_blank"
          className="w-full flex items-center gap-3 px-4 py-3 text-primary-green hover:bg-primary-green/10 rounded-xl transition-all text-sm font-bold border border-primary-green/20"
        >
          <Edit size={20} /> Éditeur Visuel
        </a>
      </nav>

      <div className="pt-6 border-t border-white/10">
        <Link to="/" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white transition-colors mb-2">
          <Eye size={20} /> Aperçu public
        </Link>
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
        >
          <LogOut size={20} /> Déconnexion
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-200 bg-white sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <span className="text-lg font-display font-bold text-slate-900">ADMIN<span className="text-primary-green">.</span> F</span>
        </div>
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-2 text-slate-600 hover:text-slate-900"
        >
          {isSidebarOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>
      </div>

      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex w-64 border-r border-slate-800 bg-slate-900 flex-col p-6 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Sidebar - Mobile Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside 
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="fixed inset-0 z-[60] bg-slate-900 p-6 flex flex-col md:hidden"
          >
            <SidebarContent />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow p-4 md:p-10 overflow-x-hidden">
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
          <h2 className="text-2xl md:text-3xl font-display font-bold">
            {activeTab === 'stats' && "Tableau de bord"}
            {activeTab === 'vehicles' && "Gestion des véhicules"}
            {activeTab === 'quotes' && "Demandes de devis"}
            {activeTab === 'settings' && "Paramètres du site"}
          </h2>
          
          <div className="flex gap-2 w-full sm:w-auto">
            <Link 
              to="/" 
              target="_blank"
              className="btn-secondary py-2 px-6 flex items-center gap-2 text-sm"
            >
              <Eye size={18} /> Aperçu public
            </Link>
            
            {activeTab === 'vehicles' && (
              <Link to="/admin/vehicles/new" className="btn-primary py-2 px-6 flex items-center gap-2 text-sm">
                <Plus size={18} /> Ajouter un véhicule
              </Link>
            )}
            
            {activeTab === 'quotes' && (
              <button onClick={exportQuotesCSV} className="btn-secondary py-2 px-6 flex items-center gap-2 text-sm">
                <Download size={18} /> Exporter CSV
              </button>
            )}
          </div>
        </header>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-10 h-10 border-4 border-primary-green border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="max-w-full overflow-x-auto">
            {activeTab === 'stats' && (
              <div className="space-y-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="glass p-6 md:p-8 rounded-3xl">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-primary-green/10 rounded-2xl text-primary-green">
                        <Car size={24} />
                      </div>
                      <TrendingUp size={20} className="text-slate-200" />
                    </div>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Véhicules</p>
                    <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900">{vehicles.length}</h3>
                  </div>
                  <div className="glass p-6 md:p-8 rounded-3xl">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-500">
                        <FileText size={24} />
                      </div>
                      <TrendingUp size={20} className="text-slate-200" />
                    </div>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Devis Reçus</p>
                    <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900">{quotes.length}</h3>
                  </div>
                  <div className="glass p-6 md:p-8 rounded-3xl">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-purple-500/10 rounded-2xl text-purple-500">
                        <Users size={24} />
                      </div>
                      <TrendingUp size={20} className="text-slate-200" />
                    </div>
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Nouveaux</p>
                    <h3 className="text-3xl md:text-4xl font-display font-bold text-slate-900">
                      {quotes.filter(q => q.status === 'Nouveau').length}
                    </h3>
                  </div>
                </div>

                <div className="glass rounded-3xl overflow-hidden">
                  <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                    <h4 className="font-bold text-slate-900">Dernières demandes</h4>
                    <button onClick={() => setActiveTab('quotes')} className="text-xs text-primary-green hover:underline">Voir tout</button>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {quotes.length === 0 ? (
                      <div className="p-10 text-center text-slate-400 italic">Aucune demande récente.</div>
                    ) : (
                      quotes.slice(0, 5).map(q => (
                        <div key={q.id} className="p-4 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-sm shrink-0 text-slate-600">
                              {q.lastName ? q.lastName.charAt(0) : (q.firstName ? q.firstName.charAt(0) : '?')}
                            </div>
                            <div>
                              <p className="font-bold text-slate-900">
                                {q.civility} {q.firstName || ''} {q.lastName || ''}
                                {(!q.firstName && !q.lastName) && 'Client sans nom'}
                              </p>
                              <p className="text-xs text-slate-400">{q.vehicleName} • {q.createdAt ? format(q.createdAt, 'dd MMM yyyy', { locale: fr }) : 'Date inconnue'}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                              q.status === 'Nouveau' ? 'bg-primary-green/10 text-primary-green' :
                              q.status === 'Contacté' ? 'bg-blue-500/10 text-blue-500' :
                              'bg-slate-100 text-slate-500'
                            }`}>
                              {q.status}
                            </div>
                            <button 
                              onClick={() => handleDeleteQuote(q.id)}
                              className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                              title="Supprimer"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'vehicles' && (
              <div className="glass rounded-3xl overflow-hidden min-w-[600px]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-xs font-bold uppercase tracking-widest text-slate-400">
                      <th className="px-6 py-4">Véhicule</th>
                      <th className="px-6 py-4">Type</th>
                      <th className="px-6 py-4">Prix</th>
                      <th className="px-6 py-4">Visibilité</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {vehicles.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">
                          Aucun véhicule enregistré. Cliquez sur "Ajouter un véhicule" pour commencer.
                        </td>
                      </tr>
                    ) : (
                      vehicles.map(v => (
                        <tr key={v.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center overflow-hidden shrink-0">
                                {v.images?.[0] ? <img src={v.images[0]} className="w-full h-full object-cover" /> : <Car size={20} className="text-slate-300" />}
                              </div>
                              <span className="font-bold text-slate-900">{v.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-500">{v.type}</td>
                          <td className="px-6 py-4 font-bold text-primary-green">{v.price.toLocaleString()} €</td>
                          <td className="px-6 py-4">
                            <button 
                              onClick={() => toggleVisibility(v)}
                              className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border transition-all ${
                                v.isVisible ? 'bg-primary-green/10 text-primary-green border-primary-green/20' : 'bg-red-500/10 text-red-500 border-red-500/20'
                              }`}
                            >
                              {v.isVisible ? 'Visible' : 'Masqué'}
                            </button>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-3">
                              <Link to={`/admin/vehicles/edit/${v.id}`} className="p-3 bg-slate-100 text-slate-600 hover:bg-primary-green hover:text-white rounded-xl transition-all shadow-sm">
                                <Edit size={18} />
                              </Link>
                              <button 
                                onClick={() => handleDeleteVehicle(v.id)} 
                                className="p-3 bg-slate-100 text-slate-600 hover:bg-red-500 hover:text-white rounded-xl transition-all shadow-sm"
                                title="Supprimer"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'quotes' && (
              <div className="glass rounded-3xl overflow-hidden min-w-[800px]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-xs font-bold uppercase tracking-widest text-slate-400">
                      <th className="px-6 py-4">Client</th>
                      <th className="px-6 py-4">Véhicule</th>
                      <th className="px-6 py-4">Financement</th>
                      <th className="px-6 py-4">Statut</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {quotes.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">
                          Aucune demande de devis reçue pour le moment.
                        </td>
                      </tr>
                    ) : (
                      quotes.map(q => (
                        <tr key={q.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-bold text-slate-900">
                                {q.civility} {q.firstName || ''} {q.lastName || ''}
                                {(!q.firstName && !q.lastName) && 'Client sans nom'}
                              </p>
                              <p className="text-xs text-slate-400">{q.email} • {q.phone}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm font-bold text-slate-900">{q.vehicleName}</td>
                          <td className="px-6 py-4 text-sm text-slate-500">{q.paymentMethod}</td>
                          <td className="px-6 py-4">
                            <select 
                              value={q.status}
                              onChange={(e) => updateQuoteStatus(q.id, e.target.value as any)}
                              className={`bg-transparent border-none text-[10px] font-bold uppercase tracking-widest outline-none cursor-pointer ${
                                q.status === 'Nouveau' ? 'text-primary-green' :
                                q.status === 'Contacté' ? 'text-blue-500' :
                                'text-slate-400'
                              }`}
                            >
                              <option value="Nouveau" className="bg-white text-slate-900">Nouveau</option>
                              <option value="Contacté" className="bg-white text-slate-900">Contacté</option>
                              <option value="Converti" className="bg-white text-slate-900">Converti</option>
                            </select>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-3">
                              <button 
                                onClick={() => setSelectedQuote(q)}
                                className="p-3 bg-slate-100 text-slate-600 hover:bg-primary-green hover:text-white rounded-xl transition-all shadow-sm"
                                title="Voir les détails"
                              >
                                <Search size={18} />
                              </button>
                              <button 
                                onClick={() => handleDeleteQuote(q.id)}
                                className="p-3 bg-slate-100 text-slate-600 hover:bg-red-500 hover:text-white rounded-xl transition-all shadow-sm"
                                title="Supprimer"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
            {activeTab === 'settings' && (
              <div className="max-w-2xl">
                <div className="glass p-8 rounded-[32px] space-y-8">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                      <ImageIcon className="text-primary-green" />
                      Image de la section Héro
                    </h3>
                    <p className="text-sm text-slate-500 mb-6">
                      Choisissez une image depuis votre galerie pour l'arrière-plan de l'accueil.
                    </p>
                    
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Sélectionner un fichier</label>
                      <div className="flex items-center gap-4">
                        <div className="flex-grow relative">
                          <input 
                            type="file"
                            accept="image/*"
                            onChange={e => setHeroImageFile(e.target.files?.[0] || null)}
                            className="absolute inset-0 opacity-0 cursor-pointer z-10"
                          />
                          <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-500 flex items-center gap-2">
                            <Upload size={18} />
                            {heroImageFile ? heroImageFile.name : "Choisir une image..."}
                          </div>
                        </div>
                        {(heroImageUrl || heroImageFile) && (
                          <button 
                            onClick={() => { setHeroImageUrl(''); setHeroImageFile(null); }}
                            className="p-3 text-slate-400 hover:text-red-500 transition-colors"
                            title="Supprimer l'image"
                          >
                            <Trash2 size={20} />
                          </button>
                        )}
                      </div>
                    </div>

                    {(heroImageUrl || heroImageFile) && (
                      <div className="mt-8 rounded-2xl overflow-hidden border border-slate-200 aspect-video relative group">
                        <img 
                          src={heroImageFile ? URL.createObjectURL(heroImageFile) : heroImageUrl} 
                          alt="Aperçu Hero" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-white font-bold text-sm">Aperçu du rendu</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-8 border-t border-slate-100">
                    <button 
                      disabled={isSavingSettings}
                      onClick={handleSaveSettings}
                      className="btn-primary w-full py-4"
                    >
                      {isSavingSettings ? "Enregistrement..." : "Enregistrer les modifications"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Quote Details Modal */}
      <AnimatePresence>
        {selectedQuote && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[32px] shadow-2xl w-full max-w-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                <div>
                  <h3 className="text-2xl font-display font-bold text-slate-900">Détails de la demande</h3>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">
                    Reçue le {format(selectedQuote.createdAt, 'dd MMMM yyyy à HH:mm', { locale: fr })}
                  </p>
                </div>
                <button onClick={() => setSelectedQuote(null)} className="p-2 hover:bg-slate-200 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Client</label>
                    <p className="text-lg font-bold text-slate-900">
                      {selectedQuote.civility} {selectedQuote.firstName || ''} {selectedQuote.lastName || ''}
                    </p>
                    <p className="text-xs text-slate-400">Né(e) le {selectedQuote.birthDate || 'Non renseigné'}</p>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Email</label>
                    <p className="text-slate-600">{selectedQuote.email}</p>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Téléphone</label>
                    <p className="text-slate-600">{selectedQuote.phone}</p>
                    {selectedQuote.whatsapp && <p className="text-xs text-emerald-600 font-bold">WhatsApp: {selectedQuote.whatsapp}</p>}
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Adresse</label>
                    <p className="text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">{selectedQuote.address}</p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Véhicule souhaité</label>
                    <p className="text-lg font-bold text-primary-green">{selectedQuote.vehicleName}</p>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Mode de paiement</label>
                    <p className="text-slate-600 font-bold">{selectedQuote.paymentMethod}</p>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Statut actuel</label>
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      selectedQuote.status === 'Nouveau' ? 'bg-primary-green/10 text-primary-green' :
                      selectedQuote.status === 'Contacté' ? 'bg-blue-500/10 text-blue-500' :
                      'bg-slate-100 text-slate-500'
                    }`}>
                      {selectedQuote.status}
                    </span>
                  </div>
                </div>

                <div className="col-span-1 md:col-span-2 pt-6 border-t border-slate-100">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">Message du client</label>
                  <div className="bg-slate-50 p-6 rounded-2xl text-slate-700 italic leading-relaxed">
                    "{selectedQuote.message || "Aucun message particulier n'a été laissé par le client."}"
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 flex justify-end gap-4">
                <button 
                  onClick={() => { handleDeleteQuote(selectedQuote.id); setSelectedQuote(null); }}
                  className="px-6 py-3 text-red-500 font-bold text-sm hover:bg-red-50 transition-colors rounded-xl"
                >
                  Supprimer la demande
                </button>
                <button 
                  onClick={() => setSelectedQuote(null)}
                  className="btn-primary px-8 py-3"
                >
                  Fermer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
