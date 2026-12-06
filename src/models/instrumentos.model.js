import { collection, getDocs, doc, getDoc, addDoc, deleteDoc } from "firebase/firestore";
import { db } from "../config/firebase.js";

const instrumentosCollection = collection(db, "Instrumentos");

export const getAllInstrumentos = async () => {
  const snapshot = await getDocs(instrumentosCollection);

  return snapshot.docs.map((item) => ({
    ...item.data(),
    id: item.id,
  }));
};

export const getInstrumentoById = async (id) => {
  const reference = doc(db, "Instrumentos", id);
  const snapshot = await getDoc(reference);

  if (!snapshot.exists()) {
    return null;
  }

  return {
    ...snapshot.data(),
    id: snapshot.id,
  };
};

export const createInstrumento = async (data) => {
  const reference = await addDoc(instrumentosCollection, data);

  return {
    ...data,
    id: reference.id,
  };
};

export const deleteInstrumento = async (id) => {
  const reference = doc(db, "Instrumentos", id);

  const snapshot = await getDoc(reference);

  if (!snapshot.exists()) {
    return null;
  }

  await deleteDoc(reference);

  return {
    ...snapshot.data(),
    id: snapshot.id,
  };
};
