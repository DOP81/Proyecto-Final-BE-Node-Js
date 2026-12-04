import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../config/firebase.js';

const instrumentosCollection = collection(db, 'instrumentos');

export const getAllInstrumentos = async () => {
  const snapshot = await getDocs(instrumentosCollection);

  return snapshot.docs.map(doc => ({ 
    id: doc.id, 
    ...doc.data() 
  }));
};

