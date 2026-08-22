// attendance_repository.ts

import pool from '../../config/database.js';
import { Attendance, CreateAttendanceDTO, UpdateAttendanceDTO } from './attendance_types.js';

// Helper to map database row to camelCase
const mapRow = (row: any): Attendance => ({
    id: row.id,
    employeeId: row.employee_id,
    date: row.date,
    checkInTime: row.check_in_time,
    checkOutTime: row.check_out_time,
    status: row.status,
    workHours: row.work_hours,
    monthlyworkingdays: row.monthlyworkingdays,
    createdAt: row.created_at,
    updatedAt: row.updated_at
});

// Get all with optional filters and pagination
export const getAttendances = async (filters: {
    employeeId?: number;
    date?: string;
    status?: string;
    dateFrom?: string;
    dateTo?: string;
    page?: number;
    limit?: number;
}): Promise<Attendance[]> => {
    const { employeeId, date, status, dateFrom, dateTo, page = 1, limit = 50 } = filters;
    const conditions: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (employeeId) {
        conditions.push(`employee_id = $${paramCount++}`);
        values.push(employeeId);
    }
    if (date) {
        conditions.push(`date = $${paramCount++}::date`);
        values.push(date);
    }
    if (status) {
        conditions.push(`status = $${paramCount++}`);
        values.push(status);
    }
    if (dateFrom) {
        conditions.push(`date >= $${paramCount++}::date`);
        values.push(dateFrom);
    }
    if (dateTo) {
        conditions.push(`date <= $${paramCount++}::date`);
        values.push(dateTo);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const offset = (page - 1) * limit;
    const query = `
        SELECT 
            id,
            employee_id,
            date,
            check_in_time,
            check_out_time,
            status,
            work_hours,
            monthlyworkingdays,
            created_at,
            updated_at
        FROM attendance
        ${whereClause}
        ORDER BY date DESC, employee_id ASC
        LIMIT $${paramCount++} OFFSET $${paramCount++}
    `;
    values.push(limit, offset);
    const result = await pool.query(query, values);
    return result.rows.map(mapRow);
};

// Get by ID
export const getAttendanceById = async (id: number): Promise<Attendance | null> => {
    const query = `
        SELECT 
            id,
            employee_id,
            date,
            check_in_time,
            check_out_time,
            status,
            work_hours,
            monthlyworkingdays,
            created_at,
            updated_at
        FROM attendance
        WHERE id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] ? mapRow(result.rows[0]) : null;
};

// Get by employeeId and date (for uniqueness check)
export const getAttendanceByEmployeeAndDate = async (employeeId: number, date: string): Promise<Attendance | null> => {
    const query = `
        SELECT 
            id,
            employee_id,
            date,
            check_in_time,
            check_out_time,
            status,
            work_hours,
            monthlyworkingdays,
            created_at,
            updated_at
        FROM attendance
        WHERE employee_id = $1 AND date = $2::date
    `;
    const result = await pool.query(query, [employeeId, date]);
    return result.rows[0] ? mapRow(result.rows[0]) : null;
};

// Create new record
export const createAttendance = async (data: CreateAttendanceDTO): Promise<Attendance> => {
    const { employeeId, date, checkInTime, checkOutTime, status, monthlyworkingdays } = data;
    // Compute workHours if both checkIn and checkOut are provided
    let workHours: number | null = null;
    if (checkInTime && checkOutTime) {
        const diffMs = new Date(checkOutTime).getTime() - new Date(checkInTime).getTime();
        workHours = parseFloat((diffMs / (1000 * 60 * 60)).toFixed(2));
    }

    const query = `
        INSERT INTO attendance (
            employee_id, date, check_in_time, check_out_time, status, work_hours, monthlyworkingdays
        ) VALUES ($1, $2::date, $3, $4, $5, $6, $7)
        RETURNING *
    `;
    const values = [
        employeeId,
        date,
        checkInTime || null,
        checkOutTime || null,
        status,
        workHours,
        monthlyworkingdays || null
    ];
    const result = await pool.query(query, values);
    return mapRow(result.rows[0]);
};

// Update existing record by ID (including workHours recomputation)
export const updateAttendance = async (id: number, data: UpdateAttendanceDTO): Promise<Attendance> => {
    // First, fetch existing to get current values for fields not being updated
    const existing = await getAttendanceById(id);
    if (!existing) {
        throw new Error('Attendance record not found');
    }

    // Merge updates with existing
    const finalCheckIn = data.checkInTime !== undefined ? data.checkInTime : existing.checkInTime;
    const finalCheckOut = data.checkOutTime !== undefined ? data.checkOutTime : existing.checkOutTime;
    const finalStatus = data.status !== undefined ? data.status : existing.status;
    const finalMonthly = data.monthlyworkingdays !== undefined ? data.monthlyworkingdays : existing.monthlyworkingdays;

    // Compute workHours based on final checkIn/checkOut
    let workHours: number | null = null;
    if (finalCheckIn && finalCheckOut) {
        const diffMs = new Date(finalCheckOut).getTime() - new Date(finalCheckIn).getTime();
        workHours = parseFloat((diffMs / (1000 * 60 * 60)).toFixed(2));
    }

    // Build dynamic SET clause
    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (data.checkInTime !== undefined) {
        fields.push(`check_in_time = $${paramCount++}`);
        values.push(data.checkInTime);
    }
    if (data.checkOutTime !== undefined) {
        fields.push(`check_out_time = $${paramCount++}`);
        values.push(data.checkOutTime);
    }
    if (data.status !== undefined) {
        fields.push(`status = $${paramCount++}`);
        values.push(data.status);
    }
    if (data.monthlyworkingdays !== undefined) {
        fields.push(`monthlyworkingdays = $${paramCount++}`);
        values.push(data.monthlyworkingdays);
    }
    // Always update workHours and updated_at
    fields.push(`work_hours = $${paramCount++}`);
    values.push(workHours);
    fields.push(`updated_at = CURRENT_TIMESTAMP`);

    if (fields.length === 0) {
        throw new Error('No fields to update');
    }

    values.push(id);
    const query = `
        UPDATE attendance
        SET ${fields.join(', ')}
        WHERE id = $${paramCount}
        RETURNING *
    `;
    const result = await pool.query(query, values);
    if (result.rows.length === 0) {
        throw new Error('Attendance record not found');
    }
    return mapRow(result.rows[0]);
};

// Delete by ID
export const deleteAttendance = async (id: number): Promise<void> => {
    const query = `DELETE FROM attendance WHERE id = $1`;
    const result = await pool.query(query, [id]);
    if (result.rowCount === 0) {
        throw new Error('Attendance record not found');
    }
};