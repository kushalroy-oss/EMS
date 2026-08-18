import { Router } from 'express';
import { getAllEmployees,getEmployeebyId,createEmployee,updateEmployee } from './employee_controller.js';  
import { asyncHandler } from '../../shared/utils/asyncHandler.js';
import { validate } from '../../shared/middlewares/validate.middleware.js';
import { createEmployeeSchema,updateEmployeeSchema } from './employee_validations.js';


const router = Router();

router.get('/', asyncHandler(getAllEmployees));
router.get('/:id',asyncHandler(getEmployeebyId));
router.post('/',validate(createEmployeeSchema),asyncHandler(createEmployee));
router.put('/:id',validate(updateEmployeeSchema),asyncHandler(updateEmployee));

// router.delete('/:id')

export default router;