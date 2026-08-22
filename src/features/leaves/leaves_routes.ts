// leaves_routes.ts

import { Router } from 'express';
import {
    getLeaves,
    getLeaveById,
    createLeave,
    updateLeave,
    deleteLeave
} from './leaves_controller.js';
import { asyncHandler } from '../../shared/utils/asyncHandler.js';
import { validate } from '../../shared/middlewares/validate.middleware.js';
import { createLeaveSchema, updateLeaveSchema } from './leaves_validations.js';

const router = Router();

router.get('/', asyncHandler(getLeaves));
router.get('/:id', asyncHandler(getLeaveById));
router.post('/', validate(createLeaveSchema), asyncHandler(createLeave));
router.put('/:id', validate(updateLeaveSchema), asyncHandler(updateLeave));
router.delete('/:id', asyncHandler(deleteLeave));

export default router;