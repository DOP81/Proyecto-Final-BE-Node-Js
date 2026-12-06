import { Router } from "express";
import {
  getInstrumentosController,
  getInstrumentoByIdController,
  createInstrumentoController,
  deleteInstrumentoByIdController,
} from "../controller/instrumentos.controller.js";
import { verifyToken } from "../middlewares/auth.middlewares.js";

const router = Router();

router.get("/", getInstrumentosController);
router.get("/:id", getInstrumentoByIdController);

router.post("/", verifyToken, createInstrumentoController);

router.delete("/:id", verifyToken, deleteInstrumentoByIdController);

export default router;