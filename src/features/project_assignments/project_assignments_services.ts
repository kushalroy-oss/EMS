import * as repository from './project_assignments_repository.js';
import { ProjectAssignment, CreateAssignmentDTO, UpdateAssignmentDTO } from './project_assignments_types.js';
import pool from '../../config/database.js';

// Helper to throw with status code
const throwError = (message: string, statusCode: number): never => {
    const error = new Error(message);
    (error as any).statusCode = statusCode;
    throw error;
};

export const getAssignments = async (filters: {
    employeeId?: number;
    projectId?: number;
    status?: string;
    role?: string;
    page?: number;
    limit?: number;
}): Promise<ProjectAssignment[]> => {
    return await repository.getAssignments(filters);
};

export const getAssignmentById = async (id: number): Promise<ProjectAssignment> => {
    const record = await repository.getAssignmentById(id);
    if (!record) throwError('Assignment not found', 404);
    return record as ProjectAssignment;
};

export const createAssignment = async (data: CreateAssignmentDTO): Promise<ProjectAssignment> => {
    // 1. Check employee exists
    const employeeCheck = await pool.query('SELECT id FROM employees WHERE id = $1', [data.employeeId]);
    if (employeeCheck.rows.length === 0) {
        throwError('Employee not found', 404);
    }

    // 2. Check project exists
    const projectCheck = await pool.query('SELECT id FROM projects WHERE id = $1', [data.projectId]);
    if (projectCheck.rows.length === 0) {
        throwError('Project not found', 404);
    }

    // 3. Prevent duplicate assignment (employee + project)
    const duplicateCheck = await pool.query(
        'SELECT id FROM project_assignments WHERE employee_id = $1 AND project_id = $2',
        [data.employeeId, data.projectId]
    );
    if (duplicateCheck.rows.length > 0) {
        throwError('Employee is already assigned to this project', 400);
    }

    // 4. (Optional) Additional business rules – e.g., overlapping dates
    // We skip for now; can be added later.

    return await repository.createAssignment(data);
};

export const updateAssignment = async (id: number, data: UpdateAssignmentDTO): Promise<ProjectAssignment> => {
    // Check if assignment exists (repository will throw if not)
    const existing = await repository.getAssignmentById(id);
    if (!existing) throwError('Assignment not found', 404);

    // No additional business rules for update – allow any changes.
    return await repository.updateAssignment(id, data);
};

export const deleteAssignment = async (id: number): Promise<void> => {
    await repository.deleteAssignment(id);
};