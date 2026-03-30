import React, { useState, useEffect } from 'react';
import { Edit2, Check, X } from 'lucide-react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { useSearchParams } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { db, auth } from '../lib/firebase';

interface EditableTextProps {
  id: string;
  defaultText: string;
  className?: string;
  isTextArea?: boolean;
}

export default function EditableText({ id, defaultText, className = '', isTextArea = false }: EditableTextProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(defaultText);
  const [tempText, setTempText] = useState(defaultText);
  const [searchParams] = useSearchParams();
  const [isAdmin, setIsAdmin] = useState(false);
  const isEditMode = searchParams.get('editMode') === 'true' && isAdmin;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAdmin(!!user);
    });
    fetchContent();
    return () => unsubscribe();
  }, []);

  const fetchContent = async () => {
    try {
      const docRef = doc(db, 'settings', 'content');
      const docSnap = await getDoc(docRef);
      if (docSnap.exists() && docSnap.data()[id]) {
        setText(docSnap.data()[id]);
        setTempText(docSnap.data()[id]);
      }
    } catch (error) {
      console.error("Error fetching editable content:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const docRef = doc(db, 'settings', 'content');
      await setDoc(docRef, { [id]: tempText }, { merge: true });
      setText(tempText);
      setIsEditing(false);
    } catch (error) {
      console.error("Error saving content:", error);
      alert("Erreur lors de l'enregistrement.");
    }
  };

  if (!isEditMode) {
    return <span className={className}>{text}</span>;
  }

  if (isEditing) {
    return (
      <div className="relative inline-block w-full group">
        {isTextArea ? (
          <textarea
            value={tempText}
            onChange={(e) => setTempText(e.target.value)}
            className={`w-full p-2 border-2 border-primary-green rounded-lg outline-none bg-white text-slate-900 ${className}`}
            rows={4}
          />
        ) : (
          <input
            type="text"
            value={tempText}
            onChange={(e) => setTempText(e.target.value)}
            className={`w-full p-2 border-2 border-primary-green rounded-lg outline-none bg-white text-slate-900 ${className}`}
          />
        )}
        <div className="absolute -top-10 right-0 flex gap-2">
          <button 
            onClick={handleSave}
            className="p-2 bg-primary-green text-white rounded-full shadow-lg hover:scale-110 transition-transform"
          >
            <Check size={16} />
          </button>
          <button 
            onClick={() => { setTempText(text); setIsEditing(false); }}
            className="p-2 bg-red-500 text-white rounded-full shadow-lg hover:scale-110 transition-transform"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="relative group inline-block cursor-pointer"
      onClick={() => setIsEditing(true)}
    >
      <span className={className}>{text}</span>
      <button 
        className="absolute -top-2 -right-6 p-1.5 bg-primary-green text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-50"
      >
        <Edit2 size={14} />
      </button>
    </div>
  );
}
