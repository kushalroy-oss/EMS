import pool from '../../config/database.js';
import { ProjectAssignment, CreateAssignmentDTO, UpdateAssignmentDTO } from './project_assignments_types.js';

// Map DB row to camelCase
const mapRow = (row: any): ProjectAssignment => ({
    id: row.id,
    employeeId: row.employee_id,
    projectId: row.project_id,
    role: row.role,
    status: row.status,
    startDate: row.start_date,
    endDate: row.end_date,
    createdAt: row.created_at,
    updatedAt: row.updated_at
});

// Get all with filters + pagination
export const getAssignments = async (filters: {
    employeeId?: number;
    projectId?: number;
    status?: string;
    role?: string;
    page?: number;
    limit?: number;
}): Promise<ProjectAssignment[]> => {
    const { employeeId, projectId, status, role, page = 1, limit = 50 } = filters;
    const conditions: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (employeeId) {
        conditions.push(`employee_id = $${paramCount++}`);
        values.push(employeeId);
    }
    if (projectId) {
        conditions.push(`project_id = $${paramCount++}`);
        values.push(projectId);
    }
    if (status) {
        conditions.push(`status = $${paramCount++}`);
        values.push(status);
    }
    if (role) {
        conditions.push(`role = $${paramCount++}`);
        values.push(role);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const offset = (page - 1) * limit;
    const query = `
        SELECT
            id, employee_id, project_id, role, status,
            start_date, end_date,
            created_at, updated_at
        FROM project_assignments
        ${whereClause}
        ORDER BY id DESC
        LIMIT $${paramCount++} OFFSET $${paramCount++}
    `;
    values.push(limit, offset);
    const result = await pool.query(query, values);
    return result.rows.map(mapRow);
};

// Get by ID
export const getAssignmentById = async (id: number): Promise<ProjectAssignment | null> => {
    const query = `
        SELECT id, employee_id, project_id, role, status,
               start_date, end_date,
               created_at, updated_at
        FROM project_assignments
        WHERE id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] ? mapRow(result.rows[0]) : null;
};

// Create new assignment
export const createAssignment = async (data: CreateAssignmentDTO): Promise<ProjectAssignment> => {
    const { employeeId, projectId, role, status = 'active', startDate, endDate } = data;
    const query = `
        INSERT INTO project_assignments (
            employee_id, project_id, role, status, start_date, end_date
        ) VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
    `;
    const values = [employeeId, projectId, role, status, startDate || null, endDate || null];
    const result = await pool.query(query, values);
    return mapRow(result.rows[0]);
};

// Update an existing assignment
export const updateAssignment = async (id: number, data: UpdateAssignmentDTO): Promise<ProjectAssignment> => {
    const existing = await getAssignmentById(id);
    if (!existing) {
        throw new Error('Assignment not found');
    }

    const fields: string[] = [];
    const values: any[] = [];
    let paramCount = 1;

    if (data.role !== undefined) {
        fields.push(`role = $${paramCount++}`);
        values.push(data.role);
    }
    if (data.status !== undefined) {
        fields.push(`status = $${paramCount++}`);
        values.push(data.status);
    }
    if (data.startDate !== undefined) {
        fields.push(`start_date = $${paramCount++}`);
        values.push(data.startDate);
    }
    if (data.endDate !== undefined) {
        fields.push(`end_date = $${paramCount++}`);
        values.push(data.endDate);
    }

    if (fields.length === 0) {
        throw new Error('No fields to update');
    }

    fields.push(`updated_at = CURRENT_TIMESTAMP`);
    values.push(id);
    const query = `
        UPDATE project_assignments
        SET ${fields.join(', ')}
        WHERE id = $${paramCount}
        RETURNING *
    `;
    const result = await pool.query(query, values);
    return mapRow(result.rows[0]);
};

// Delete (hard delete)
export const deleteAssignment = async (id: number): Promise<void> => {
    const query = `DELETE FROM project_assignments WHERE id = $1`;
    const result = await pool.query(query, [id]);
    if (result.rowCount === 0) {
        throw new Error('Assignment not found');
    }
};