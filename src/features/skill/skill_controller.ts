import { Request, Response } from 'express';
import * as skillService from './skill_services.js';
import { sendSuccess } from '../../shared/utils/responseHandler.js';

export const getAllSkills = async (req: Request, res: Response) => {
    const skills = await skillService.getAllSkills();
    sendSuccess(res, skills, 'Skills fetched successfully');
};
