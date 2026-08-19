import { Router } from 'express';
import { getAllClients, getClientById } from './client_controller.js';
import { asyncHandler } from '../../shared/utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(getAllClients));
router.get('/:id', asyncHandler(getClientById));

export default router;