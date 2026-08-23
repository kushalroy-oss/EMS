import { Request, Response } from 'express';
import * as assignmentService from './project_assignments_services.js';
import { sendSuccess } from '../../shared/utils/responseHandler.js';
import { assignmentQuerySchema } from './project_assignments_validations.js';

export const getAssignments = async (req: Request, res: Response) => {
    // Validate query parameters
    const { error, value } = assignmentQuerySchema.validate(req.query, {
        abortEarly: false,
        stripUnknown: true
    });
    if (error) {
        return res.status(400).json({
            success: false,
            message: 'Invalid query parameters',
            errors: error.details.map(d => ({
                field: d.path.join('.'),
                message: d.message
            }))
        });
    }
    const assignments = await assignmentService.getAssignments(value);
    sendSuccess(res, assignments, 'Assignments fetched successfully');
};

export const getAssignmentById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({ success: false, message: 'Invalid or missing ID' });
    }
    const record = await assignmentService.getAssignmentById(id);
    sendSuccess(res, record, 'Assignment fetched successfully');
};

export const createAssignment = async (req: Request, res: Response) => {
    // Validation done by middleware
    const newRecord = await assignmentService.createAssignment(req.body);
    sendSuccess(res, newRecord, 'Assignment created successfully', 201);
};

export const updateAssignment = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({ success: false, message: 'Invalid or missing ID' });
    }
    const updated = await assignmentService.updateAssignment(id, req.body);
    sendSuccess(res, updated, 'Assignment updated successfully');
};

export const deleteAssignment = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({ success: false, message: 'Invalid or missing ID' });
    }
    await assignmentService.deleteAssignment(id);
    sendSuccess(res, null, 'Assignment deleted successfully');
};