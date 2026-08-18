import { Router } from 'express';
import { getAllDepartments } from './department_controller.js'; 
import { asyncHandler } from '../../shared/utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(getAllDepartments));

export default router;