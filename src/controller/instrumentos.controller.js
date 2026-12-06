import {
  listInstrumentos,
  findInstrumento,
  addInstrumento,
  removeInstrumento,
} from "../services/instrumentos.service.js";

export const getInstrumentosController = async (req, res) => {
  try {
    const instrumentos = await listInstrumentos();
    res.status(200).json(instrumentos);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener los instrumentos" });
  }
};

export const getInstrumentoByIdController = async (req, res) => {
  try {
    const instrumento = await findInstrumento(req.params.id);

    if (!instrumento) {
      return res.status(404).json({
        error: "Instrumento no encontrado",
      });
    }

    res.status(200).json(instrumento);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener el instrumento" });
  }
};

export const createInstrumentoController = async (req, res) => {
  try {
    const { nombre, precio } = req.body ?? {};

    if (
      typeof nombre !== "string" ||
      !nombre.trim() ||
      typeof precio !== "number" ||
      Number.isNaN(precio) ||
      precio <= 0
    ) {
      return res.status(400).json({
        error: "Nombre y precio válidos son obligatorios",
      });
    }

    const instrumento = await addInstrumento({
      nombre: nombre.trim(),
      precio,
    });

    res.status(201).json(instrumento);
  } catch (error) {
    res.status(500).json({
      error: "Error al crear el instrumento",
    });
  }
};

export const deleteInstrumentoByIdController = async (req, res) => {
  try {
    const instrumento = await removeInstrumento(req.params.id);

    if (!instrumento) {
      return res.status(404).json({
        error: "Instrumento no encontrado",
      });
    }

    res.status(200).json({
      message: "Instrumento eliminado",
      instrumento,
    });
  } catch (error) {
    res.status(500).json({
      error: "Error al eliminar el instrumento",
    });
  }
};