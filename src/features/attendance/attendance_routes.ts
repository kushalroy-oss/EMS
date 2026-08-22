// attendance_routes.ts

import { Router } from 'express';
import {
    getAttendances,
    getAttendanceById,
    createAttendance,
    updateAttendance,
    deleteAttendance
} from './attendance_controller.js';
import { asyncHandler } from '../../shared/utils/asyncHandler.js';
import { validate } from '../../shared/middlewares/validate.middleware.js';
import { createAttendanceSchema, updateAttendanceSchema } from './attendance_validations.js';

const router = Router();

router.get('/', asyncHandler(getAttendances));
router.get('/:id', asyncHandler(getAttendanceById));
router.post('/', validate(createAttendanceSchema), asyncHandler(createAttendance));
router.put('/:id', validate(updateAttendanceSchema), asyncHandler(updateAttendance));
router.delete('/:id', asyncHandler(deleteAttendance));

export default router;