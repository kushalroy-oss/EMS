
import { Request, Response } from 'express';
import * as projectService from './project_services.js';
import { sendSuccess } from '../../shared/utils/responseHandler.js';

export const getAllProjects = async (req: Request, res: Response) => {
    const projects = await projectService.getAllProjects();
    sendSuccess(res, projects, 'Projects fetched successfully');
};

export const getProjectById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (isNaN(id) || !Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid project ID'
        });
    }

    try {
        const project = await projectService.getProjectById(id);
        sendSuccess(res, project, 'Project fetched successfully');
    } catch (error: any) {
        if (error.message === 'Project not found') {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }
        throw error;
    }
};

export const getProjectsByClient = async (req: Request, res: Response) => {
    const clientId = Number(req.params.clientId);

    if (isNaN(clientId) || !Number.isInteger(clientId) || clientId <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid client ID'
        });
    }

    try {
        const projects = await projectService.getProjectsByClient(clientId);
        sendSuccess(res, projects, 'Projects fetched successfully');
    } catch (error: any) {
        if (error.message === 'Client not found') {
            return res.status(404).json({
                success: false,
                message: 'Client not found'
            });
        }
        throw error;
    }
};


export const createProject = async (req: Request, res: Response) => {
    let skills = req.body.skills;

    if (typeof skills === 'string') {
        try {
            skills = JSON.parse(skills);
        } catch {
            skills = skills.split(',').map(s => s.trim()).filter(s => s);
        }
    }

    const projectData = {
        ...req.body,
        skills: skills || null,  
        logo: req.file ? `/uploads/projects/${req.file.filename}` : null
    };

    const project = await projectService.createProject(projectData);
    sendSuccess(res, project, 'Project created successfully', 201);
};


export const updateProject = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if (isNaN(id) || !Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            success: false,
            message: 'Invalid project ID'
        });
    }

    try {
        let skills = req.body.skills;
        if (typeof skills === 'string') {
            try {
                skills = JSON.parse(skills);
            } catch {
                skills = skills.split(',').map(s => s.trim()).filter(s => s);
            }
        }

        const projectData = {
            ...req.body,
            skills: skills !== undefined ? skills : undefined,
            logo: req.file ? `/uploads/projects/${req.file.filename}` : undefined
        };

        const project = await projectService.updateProject(id, projectData);
        sendSuccess(res, project, 'Project updated successfully');
    } catch (error: any) {
        if (error.message === 'Project not found') {
            return res.status(404).json({
                success: false,
                message: 'Project not found'
            });
        }
        throw error;
    }
};