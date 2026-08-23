import { Router } from 'express';
import { getAllClients, getClientById, createClient } from './client_controller.js';
import { asyncHandler } from '../../shared/utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(getAllClients));
router.get('/:id', asyncHandler(getClientById));
router.post('/', asyncHandler(createClient));   // NEW

export default router;