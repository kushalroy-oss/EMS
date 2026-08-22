
import * as repository from './leaves_repository.js';
import { Leave, CreateLeaveDTO, UpdateLeaveDTO } from './leaves_types.js';
import pool from '../../config/database.js';

const throwError = (message: string, statusCode: number): never => {
    const error = new Error(message);
    (error as any).statusCode = statusCode;
    throw error;
};

export const getLeaves = async (filters: {
    employeeId?: number;
    status?: string;
    leaveType?: string;
    dateFrom?: string;
    dateTo?: string;
    page?: number;
    limit?: number;
}): Promise<Leave[]> => {
    return await repository.getLeaves(filters);
};

export const getLeaveById = async (id: number): Promise<Leave> => {
    const record = await repository.getLeaveById(id);
    if (record === null) {
        const error = new Error('Leave record not found');
        (error as any).statusCode = 404;
        throw error;
    }
    return record;
};

export const createLeave = async (data: CreateLeaveDTO): Promise<Leave> => {
    // Check employee exists
    const employeeCheck = await pool.query('SELECT id FROM employees WHERE id = $1', [data.employeeId]);
    if (employeeCheck.rows.length === 0) {
        throwError('Employee not found', 404);
    }

    // If approvedById is provided, check approver exists
    if (data.approvedById) {
        const approverCheck = await pool.query('SELECT id FROM employees WHERE id = $1', [data.approvedById]);
        if (approverCheck.rows.length === 0) {
            throwError('Approver employee not found', 404);
        }
    }

    // (Optional) Check for overlapping leaves – we skip for brevity

    return await repository.createLeave(data);
};

export const updateLeave = async (id: number, data: UpdateLeaveDTO): Promise<Leave> => {
    // Check if leave exists (repository will throw if not found)
    const existing = await repository.getLeaveById(id);
    if (!existing) {
        throwError('Leave record not found', 404);
    }

    // If approvedById is being set, validate
    if (data.approvedById) {
        const approverCheck = await pool.query('SELECT id FROM employees WHERE id = $1', [data.approvedById]);
        if (approverCheck.rows.length === 0) {
            throwError('Approver employee not found', 404);
        }
    }

    // If status changes to 'approved' but no approvedById, we could add a check here as well.
    // But the Joi validation already handles that if we included it.

    return await repository.updateLeave(id, data);
};

export const deleteLeave = async (id: number): Promise<void> => {
    try {
        await repository.deleteLeave(id);
    } catch (error: any) {
        if (error.message === 'Leave record not found') {
            throwError('Leave record not found', 404);
        }
        throw error;
    }
};