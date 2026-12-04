import { listInstrumentos } from '../services/instrumentos.service.js';

export const getInstrumentosController = async (req, res) => {
    try {
        const instrumentos = await listInstrumentos();
        res.status(200).json(instrumentos);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los instrumentos' });
    }
};