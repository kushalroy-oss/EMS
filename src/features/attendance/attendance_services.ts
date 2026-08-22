// attendance_services.ts

import * as repository from './attendance_repository.js';
import { Attendance, CreateAttendanceDTO, UpdateAttendanceDTO } from './attendance_types.js';
import pool from '../../config/database.js'; // NEW import

// Helper to throw with status code
const throwError = (message: string, statusCode: number): never => {
    const error = new Error(message);
    (error as any).statusCode = statusCode;
    throw error;
};

export const getAttendances = async (filters: {
    employeeId?: number;
    date?: string;
    status?: string;
    dateFrom?: string;
    dateTo?: string;
    page?: number;
    limit?: number;
}): Promise<Attendance[]> => {
    return await repository.getAttendances(filters);
};

export const getAttendanceById = async (id: number): Promise<Attendance> => {
    const record = await repository.getAttendanceById(id);
    if (record === null) {
        const error = new Error('Attendance record not found');
        (error as any).statusCode = 404;
        throw error;
    }
    return record;
};

export const createAttendance = async (data: CreateAttendanceDTO): Promise<Attendance> => {
    // 1. Check if employee exists
    const employeeCheck = await pool.query('SELECT id FROM employees WHERE id = $1', [data.employeeId]);
    if (employeeCheck.rows.length === 0) {
        throwError('Employee not found', 404);
    }

    // 2. Check duplicate
    const existing = await repository.getAttendanceByEmployeeAndDate(data.employeeId, data.date as string);
    if (existing) {
        throwError('Attendance record already exists for this employee on this date', 400);
    }

    // 3. Repository will compute workHours
    return await repository.createAttendance(data);
};

export const updateAttendance = async (id: number, data: UpdateAttendanceDTO): Promise<Attendance> => {
    // Repository will handle not-found and recomputation
    try {
        return await repository.updateAttendance(id, data);
    } catch (error: any) {
        // Re-throw with status code if needed
        if (error.message === 'Attendance record not found') {
            throwError('Attendance record not found', 404);
        }
        throw error;
    }
};

export const deleteAttendance = async (id: number): Promise<void> => {
    try {
        await repository.deleteAttendance(id);
    } catch (error: any) {
        if (error.message === 'Attendance record not found') {
            throwError('Attendance record not found', 404);
        }
        throw error;
    }
};