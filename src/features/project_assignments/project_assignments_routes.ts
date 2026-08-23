import { Router } from 'express';
import {
    getAssignments,
    getAssignmentById,
    createAssignment,
    updateAssignment,
    deleteAssignment
} from './project_assignments_controller.js';
import { asyncHandler } from '../../shared/utils/asyncHandler.js';
import { validate } from '../../shared/middlewares/validate.middleware.js';
import { createAssignmentSchema, updateAssignmentSchema } from './project_assignments_validations.js';

const router = Router();

router.get('/', asyncHandler(getAssignments));
router.get('/:id', asyncHandler(getAssignmentById));
router.post('/', validate(createAssignmentSchema), asyncHandler(createAssignment));
router.put('/:id', validate(updateAssignmentSchema), asyncHandler(updateAssignment));
router.delete('/:id', asyncHandler(deleteAssignment));

export default router;