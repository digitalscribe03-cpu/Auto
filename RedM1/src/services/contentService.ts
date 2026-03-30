import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface PageContent {
  id: string;
  [key: string]: any;
}

export const getContent = async (pageId: string): Promise<PageContent | null> => {
  const docRef = doc(db, 'content', pageId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as PageContent;
  }
  return null;
};

export const updateContent = async (pageId: string, data: any) => {
  const docRef = doc(db, 'content', pageId);
  await setDoc(docRef, data, { merge: true });
};

export const subscribeToContent = (pageId: string, callback: (data: any) => void) => {
  const docRef = doc(db, 'content', pageId);
  return onSnapshot(docRef, (doc) => {
    if (doc.exists()) {
      callback(doc.data());
    }
  });
};
