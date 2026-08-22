// attendance_controller.ts

import { Request, Response } from 'express';
import * as attendanceService from './attendance_services.js';
import { sendSuccess } from '../../shared/utils/responseHandler.js';
import { attendanceQuerySchema } from './attendance_validations.js';

export const getAttendances = async (req: Request, res: Response) => {
    // Validate query parameters
    const { error, value } = attendanceQuerySchema.validate(req.query, {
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
    const filters = value;
    const attendances = await attendanceService.getAttendances(filters);
    sendSuccess(res, attendances, 'Attendances fetched successfully');
};

export const getAttendanceById = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ success: false, message: 'Invalid ID' });
    }
    const record = await attendanceService.getAttendanceById(id);
    sendSuccess(res, record, 'Attendance record fetched successfully');
};

export const createAttendance = async (req: Request, res: Response) => {
    // Validation is done by middleware (validate(createAttendanceSchema))
    const newRecord = await attendanceService.createAttendance(req.body);
    sendSuccess(res, newRecord, 'Attendance record created successfully', 201);
};

export const updateAttendance = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ success: false, message: 'Invalid ID' });
    }
    // Validation done by middleware
    const updated = await attendanceService.updateAttendance(id, req.body);
    sendSuccess(res, updated, 'Attendance record updated successfully');
};

export const deleteAttendance = async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ success: false, message: 'Invalid ID' });
    }
    await attendanceService.deleteAttendance(id);
    sendSuccess(res, null, 'Attendance record deleted successfully');
};