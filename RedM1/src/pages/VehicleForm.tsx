import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Plus, X, Image as ImageIcon, Upload, CheckCircle } from 'lucide-react';
import { doc, getDoc, addDoc, updateDoc, collection } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../lib/firebase';
import { Vehicle } from '../types';

export default function VehicleForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState<Partial<Vehicle>>({
    name: '',
    brand: 'AIXAM',
    type: 'Essence',
    price: 0,
    description: '',
    specs: [''],
    images: ['', ''],
    isVisible: true
  });
  const [imageFiles, setImageFiles] = useState<(File | null)[]>([null, null]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [fetching, setFetching] = useState(isEdit);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      const fetchVehicle = async () => {
        try {
          const docSnap = await getDoc(doc(db, 'vehicles', id));
          if (docSnap.exists()) {
            const data = docSnap.data() as Vehicle;
            setFormData({
              ...data,
              isVisible: data.isVisible !== false // Default to true if missing
            });
          }
        } catch (error) {
          console.error(error);
        } finally {
          setFetching(false);
        }
      };
      fetchVehicle();
    }
  }, [id, isEdit]);

  const handleAddSpec = () => {
    setFormData({ ...formData, specs: [...(formData.specs || []), ''] });
  };

  const handleRemoveSpec = (index: number) => {
    const newSpecs = [...(formData.specs || [])];
    newSpecs.splice(index, 1);
    setFormData({ ...formData, specs: newSpecs });
  };

  const handleSpecChange = (index: number, value: string) => {
    const newSpecs = [...(formData.specs || [])];
    newSpecs[index] = value;
    setFormData({ ...formData, specs: newSpecs });
  };

  const handleFileChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      const newFiles = [...imageFiles];
      newFiles[index] = file;
      setImageFiles(newFiles);
      
      // Compress and convert to Base64
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          // Max dimension 800px for safety and speed
          const MAX_DIM = 800;
          if (width > height) {
            if (width > MAX_DIM) {
              height *= MAX_DIM / width;
              width = MAX_DIM;
            }
          } else {
            if (height > MAX_DIM) {
              width *= MAX_DIM / height;
              height = MAX_DIM;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Quality 0.7 to keep size small
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          const newImages = [...(formData.images || [])];
          newImages[index] = dataUrl;
          setFormData({ ...formData, images: newImages });
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || success) return;
    
    setLoading(true);
    setError('');
    setStatus('Préparation...');

    try {
      const finalImages = [...(formData.images || [])];
      
      // Ensure we have at least 2 images
      const validImagesCount = finalImages.filter(img => img && img.length > 10).length;
      if (validImagesCount < 2) {
        throw new Error("Action impossible : Vous devez impérativement ajouter au moins 2 photos pour enregistrer le véhicule.");
      }

      setStatus('Enregistrement final...');
      const vehicleData = {
        ...formData,
        images: finalImages,
        isVisible: formData.isVisible !== false,
        updatedAt: Date.now()
      };

      // Save directly to Firestore (Base64 strings are stored as text)
      if (isEdit) {
        await updateDoc(doc(db, 'vehicles', id), vehicleData);
      } else {
        await addDoc(collection(db, 'vehicles'), {
          ...vehicleData,
          createdAt: Date.now()
        });
      }

      setSuccess(true);
      setStatus('Enregistré !');
      
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 2000);

    } catch (error: any) {
      console.error("CRITICAL SUBMISSION ERROR:", error);
      let errorMessage = "L'enregistrement a échoué.";
      
      if (error.code === 'permission-denied') {
        errorMessage = "ERREUR DE PERMISSION : Accès refusé par la base de données.";
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      alert("⚠️ " + errorMessage);
      setStatus('');
      setLoading(false);
      setSuccess(false);
    }
  };

  if (fetching) return <div className="min-h-screen flex items-center justify-center bg-white"><div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-10">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/admin/dashboard')} className="p-2 text-slate-400 hover:text-primary transition-colors">
              <ArrowLeft size={24} />
            </button>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-slate-900">
              {isEdit ? "Modifier le véhicule" : "Nouveau véhicule"}
            </h1>
          </div>
        </header>

        {success && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-emerald-50 border border-emerald-100 text-emerald-600 p-6 rounded-3xl mb-8 flex items-center gap-4"
          >
            <CheckCircle className="shrink-0" size={32} />
            <div>
              <p className="font-bold text-lg">Enregistrement réussi !</p>
              <p className="text-sm opacity-80">Le véhicule est maintenant visible sur le site public.</p>
            </div>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="glass p-8 rounded-3xl space-y-6 border border-slate-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Marque</label>
                <select 
                  required
                  value={formData.brand}
                  onChange={e => setFormData({...formData, brand: e.target.value})}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors appearance-none text-slate-900"
                >
                  <option value="AIXAM">AIXAM</option>
                  <option value="LIGIER">LIGIER</option>
                  <option value="MICROCAR">MICROCAR</option>
                  <option value="CASALINI">CASALINI</option>
                  <option value="CHATENET">CHATENET</option>
                  <option value="Autres">Autres</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Nom du modèle</label>
                <input 
                  required
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors text-slate-900"
                  placeholder="Ex: City GTO"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Type de moteur</label>
                <select 
                  required
                  value={formData.type}
                  onChange={e => setFormData({...formData, type: e.target.value as any})}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors appearance-none text-slate-900"
                >
                  <option value="Essence">Essence</option>
                  <option value="Hybride">Hybride</option>
                  <option value="Électrique">Électrique</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Prix (€)</label>
                <input 
                  required
                  type="number"
                  value={formData.price}
                  onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors text-slate-900"
                  placeholder="14990"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Statut</label>
                <div className="flex items-center gap-4 h-[50px]">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={formData.isVisible}
                      onChange={e => setFormData({...formData, isVisible: e.target.checked})}
                      className="w-5 h-5 accent-primary"
                    />
                    <span className="text-sm text-slate-600 font-bold">Visible sur le site</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Description</label>
              <textarea 
                required
                rows={4}
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors resize-none text-slate-900"
                placeholder="Décrivez le véhicule en quelques lignes..."
              />
            </div>
          </div>

          <div className="glass p-8 rounded-3xl space-y-6 border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900">Photos (2 obligatoires)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[0, 1].map((idx) => (
                <div key={idx} className="space-y-4">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Photo {idx + 1}</label>
                  
                  <div className="aspect-[4/3] bg-white rounded-2xl overflow-hidden relative flex items-center justify-center border-2 border-dashed border-slate-200 hover:border-primary/30 transition-colors">
                    {formData.images?.[idx] ? (
                      <img src={formData.images[idx]} className="w-full h-full object-cover" />
                    ) : (
                      <div className="text-center text-slate-300">
                        <Upload size={48} className="mx-auto mb-2" />
                        <p className="text-[10px] uppercase tracking-widest font-bold">Cliquez pour uploader</p>
                      </div>
                    )}
                    <input 
                      type="file" 
                      accept="image/*"
                      onChange={(e) => handleFileChange(idx, e)}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-8 rounded-3xl space-y-6 border border-slate-100">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">Caractéristiques</h3>
              <button 
                type="button"
                onClick={handleAddSpec}
                className="text-primary flex items-center gap-2 text-sm font-bold hover:underline"
              >
                <Plus size={16} /> Ajouter
              </button>
            </div>
            <div className="space-y-4">
              {formData.specs?.map((spec, i) => (
                <div key={i} className="flex gap-4">
                  <input 
                    required
                    type="text"
                    value={spec}
                    onChange={e => handleSpecChange(i, e.target.value)}
                    className="flex-grow bg-white border border-slate-200 rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors text-slate-900"
                    placeholder="Ex: Caméra de recul"
                  />
                  <button 
                    type="button"
                    onClick={() => handleRemoveSpec(i)}
                    className="p-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            <button 
              disabled={loading || success}
              type="submit" 
              className={`btn-primary flex-grow py-4 flex items-center justify-center gap-2 transition-all ${success ? 'bg-emerald-600 border-emerald-600' : ''}`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {status}
                </>
              ) : success ? (
                <>
                  <CheckCircle size={20} /> Enregistré !
                </>
              ) : (
                <>
                  <Save size={20} /> Enregistrer le véhicule
                </>
              )}
            </button>
            <button 
              type="button"
              onClick={() => navigate('/admin/dashboard')}
              className="btn-secondary px-10"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
