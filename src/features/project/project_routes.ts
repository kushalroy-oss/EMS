import { Router } from 'express';
import {getAllProjects, getProjectById,getProjectsByClient,createProject, updateProject,} from './project_controller.js';
import { asyncHandler } from '../../shared/utils/asyncHandler.js';
import { validate } from '../../shared/middlewares/validate.middleware.js';
import { uploadProjectLogo } from '../../shared/middlewares/upload.middleware.js';
import { createProjectSchema, updateProjectSchema } from './project_validations.js';

const router = Router();
router.get('/', asyncHandler(getAllProjects));
router.get('/:id', asyncHandler(getProjectById));
router.get('/client/:clientId', asyncHandler(getProjectsByClient));

router.post('/',uploadProjectLogo,validate(createProjectSchema),asyncHandler(createProject));
router.put( '/:id',validate(updateProjectSchema),uploadProjectLogo,asyncHandler(updateProject));


export default router;