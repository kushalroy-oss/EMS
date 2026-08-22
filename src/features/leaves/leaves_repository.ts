// leaves_repository.ts

import pool from '../../config/database.js';
import { Leave, CreateLeaveDTO, UpdateLeaveDTO } from './leaves_types.js';

// Helper to map DB row to camelCase
const mapRow = (row: any): Leave => ({
    id: row.id,
    employeeId: row.employee_id,
    leaveType: row.leave_type,
    startDate: row.start_date,
    endDate: row.end_date,
    totalDays: row.total_days,
    reason: row.reason,
    status: row.status,
    approvedById: row.approved_by_id,
    appliedAt: row.applied_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at
});

// Get all leaves with filters and pagination
export const getLeaves = async (filters: {
    employeeId?: number;
    status?: string;
    leaveType?: string;
    dateFrom?: string;
    dateTo?: string;
    page?: number;
    limit?: number;
}): Promise<Leave[]> => {
    const { employeeId, status, leaveType, dateFrom, dateTo, page = 1, limit = 50 } = filters;
    const conditions: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (employeeId) {
        conditions.push(`employee_id = $${paramCount++}`);
        values.push(employeeId);
    }
    if (status) {
        conditions.push(`status = $${paramCount++}`);
        values.push(status);
    }
    if (leaveType) {
        conditions.push(`leave_type = $${paramCount++}`);
        values.push(leaveType);
    }
    if (dateFrom) {
        conditions.push(`start_date >= $${paramCount++}::date`);
        values.push(dateFrom);
    }
    if (dateTo) {
        conditions.push(`end_date <= $${paramCount++}::date`);
        values.push(dateTo);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const offset = (page - 1) * limit;
    const query = `
        SELECT
            id,
            employee_id,
            leave_type,
            start_date,
            end_date,
            total_days,
            reason,
            status,
            approved_by_id,
            applied_at,
            created_at,
            updated_at
        FROM leaves
        ${whereClause}
        ORDER BY start_date DESC, employee_id ASC
        LIMIT $${paramCount++} OFFSET $${paramCount++}
    `;
    values.push(limit, offset);
    const result = await pool.query(query, values);
    return result.rows.map(mapRow);
};

// Get by ID
export const getLeaveById = async (id: number): Promise<Leave | null> => {
    const query = `
        SELECT
            id,
            employee_id,
            leave_type,
            start_date,
            end_date,
            total_days,
            reason,
            status,
            approved_by_id,
            applied_at,
            created_at,
            updated_at
        FROM leaves
        WHERE id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] ? mapRow(result.rows[0]) : null;
};

// Create a new leave record
export const createLeave = async (data: CreateLeaveDTO): Promise<Leave> => {
    const { employeeId, leaveType, startDate, endDate, reason, status, approvedById } = data;

    // Calculate total days (inclusive)
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = end.getTime() - start.getTime();
    const totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const query = `
        INSERT INTO leaves (
            employee_id, leave_type, start_date, end_date, total_days,
            reason, status, approved_by_id, applied_at
        ) VALUES ($1, $2, $3::date, $4::date, $5, $6, $7, $8, CURRENT_TIMESTAMP)
        RETURNING *
    `;
    const values = [
        employeeId,
        leaveType,
        startDate,
        endDate,
        totalDays,
        reason || null,
        status || 'pending',
        approvedById || null
    ];
    const result = await pool.query(query, values);
    return mapRow(result.rows[0]);
};

// Update an existing leave
export const updateLeave = async (id: number, data: UpdateLeaveDTO): Promise<Leave> => {
    // First fetch existing to merge
    const existing = await getLeaveById(id);
    if (!existing) {
        throw new Error('Leave record not found');
    }

    // Merge values
    const finalLeaveType = data.leaveType !== undefined ? data.leaveType : existing.leaveType;
    const finalStartDate = data.startDate !== undefined ? data.startDate : existing.startDate;
    const finalEndDate = data.endDate !== undefined ? data.endDate : existing.endDate;
    const finalReason = data.reason !== undefined ? data.reason : existing.reason;
    const finalStatus = data.status !== undefined ? data.status : existing.status;
    const finalApprovedById = data.approvedById !== undefined ? data.approvedById : existing.approvedById;

    // Recalculate totalDays if dates changed
    let totalDays = existing.totalDays;
    if (data.startDate !== undefined || data.endDate !== undefined) {
        const start = new Date(finalStartDate);
        const end = new Date(finalEndDate);
        const diffTime = end.getTime() - start.getTime();
        totalDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
    }

    // Build dynamic SET clause
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (data.leaveType !== undefined) {
        fields.push(`leave_type = $${paramCount++}`);
        values.push(data.leaveType);
    }
    if (data.startDate !== undefined) {
        fields.push(`start_date = $${paramCount++}::date`);
        values.push(data.startDate);
    }
    if (data.endDate !== undefined) {
        fields.push(`end_date = $${paramCount++}::date`);
        values.push(data.endDate);
    }
    if (data.reason !== undefined) {
        fields.push(`reason = $${paramCount++}`);
        values.push(data.reason);
    }
    if (data.status !== undefined) {
        fields.push(`status = $${paramCount++}`);
        values.push(data.status);
    }
    if (data.approvedById !== undefined) {
        fields.push(`approved_by_id = $${paramCount++}`);
        values.push(data.approvedById);
    }
    // Always update total_days if dates changed; but we'll just update it always with the computed value
    fields.push(`total_days = $${paramCount++}`);
    values.push(totalDays);

    fields.push(`updated_at = CURRENT_TIMESTAMP`);

    if (fields.length === 0) {
        throw new Error('No fields to update');
    }

    values.push(id);
    const query = `
        UPDATE leaves
        SET ${fields.join(', ')}
        WHERE id = $${paramCount}
        RETURNING *
    `;
    const result = await pool.query(query, values);
    if (result.rows.length === 0) {
        throw new Error('Leave record not found');
    }
    return mapRow(result.rows[0]);
};

// Delete a leave by ID
export const deleteLeave = async (id: number): Promise<void> => {
    const query = `DELETE FROM leaves WHERE id = $1`;
    const result = await pool.query(query, [id]);
    if (result.rowCount === 0) {
        throw new Error('Leave record not found');
    }
};