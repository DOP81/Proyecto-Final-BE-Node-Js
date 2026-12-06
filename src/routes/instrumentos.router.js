import { Router } from 'express';
import { getInstrumentosController } from '../controller/instrumentos.controller.js';

const router = Router();

router.get('/', getInstrumentosController);


export default router;