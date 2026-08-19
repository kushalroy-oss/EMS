import { Router } from 'express';
import { getAllSkills } from './skill_controller'
import { asyncHandler } from '../../shared/utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(getAllSkills));

export default router