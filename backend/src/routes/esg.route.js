import { Router } from 'express';
import * as esgController from '../controllers/esg.controller.js';

const router = Router();

router.post('/transactions', esgController.addTransaction);

router.get('/transactions', esgController.getTransactions);

router.post('/summary', esgController.generateSummary);

router.post('/filter', esgController.filterTransactions);

export default router;
