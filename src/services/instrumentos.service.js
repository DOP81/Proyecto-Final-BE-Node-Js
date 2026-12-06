import {
  getAllInstrumentos,
  getInstrumentoById,
  createInstrumento,
  deleteInstrumento,
} from "../models/instrumentos.models.js";

export const listInstrumentos = async () => {
  return await getAllInstrumentos();
};

export const findInstrumento = async (id) => {
  return await getInstrumentoById(id);
};

export const addInstrumento = async (data) => {
  return await createInstrumento(data);
};

export const removeInstrumento = async (id) => {
  return await deleteInstrumento(id);
};