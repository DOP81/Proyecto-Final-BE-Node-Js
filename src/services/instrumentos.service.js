import { getAllInstrumentos } from '../models/instrumentos.model.js';

export const listInstrumentos = async () => {
  return await getAllInstrumentos();
};
