// leaves_controller.ts

import { Request, Response } from 'express';
import * as leaveService from './leaves_services.js';
import { sendSuccess } from '../../shared/utils/responseHandler.js';
import { leaveQuerySchema } from './leaves_validations.js';

export const getLeaves = async (req: Request, res: Response) => {
    const { error, value } = leaveQuerySchema.validate(req.query, {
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
    const leaves = await leaveService.getLeaves(value);
    sendSuccess(res, leaves, 'Leaves fetched successfully');
};

export const getLeaveById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({ success: false, message: 'Invalid or missing ID' });
    }
    const record = await leaveService.getLeaveById(id);
    sendSuccess(res, record, 'Leave record fetched successfully');
};

export const createLeave = async (req: Request, res: Response) => {
    // Validation done by middleware
    const newRecord = await leaveService.createLeave(req.body);
    sendSuccess(res, newRecord, 'Leave record created successfully', 201);
};

export const updateLeave = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({ success: false, message: 'Invalid or missing ID' });
    }
    const updated = await leaveService.updateLeave(id, req.body);
    sendSuccess(res, updated, 'Leave record updated successfully');
};

export const deleteLeave = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id) || id <= 0) {
        return res.status(400).json({ success: false, message: 'Invalid or missing ID' });
    }
    await leaveService.deleteLeave(id);
    sendSuccess(res, null, 'Leave record deleted successfully');
};