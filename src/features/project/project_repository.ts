

import pool from '../../config/database.js';
import { Project, CreateProjectDTO, ProjectWithClient, UpdateProjectDTO } from './project_types.js';


export const getAllProjects = async (): Promise<ProjectWithClient[]> => {
    const query = `
        SELECT 
            p.id,
            p.client_id as "clientId",
            c.name as "clientName",
            p.name,
            p.logo,
            p.description,
            p.skills,
            p.status,
            p.progress,
            p.budget,
            p.revenue,
            p.start_date as "startDate",
            p.end_date as "endDate",
            p.created_at as "createdAt",
            p.updated_at as "updatedAt"
        FROM projects p
        JOIN clients c ON p.client_id = c.id
        ORDER BY p.created_at DESC
    `;
    const result = await pool.query(query);
    return result.rows;
};


export const getProjectById = async (id: number): Promise<ProjectWithClient | null> => {
    const query = `
        SELECT 
            p.id,
            p.client_id as "clientId",
            c.name as "clientName",
            p.name,
            p.logo,
            p.description,
            p.skills,
            p.status,
            p.progress,
            p.budget,
            p.revenue,
            p.start_date as "startDate",
            p.end_date as "endDate",
            p.created_at as "createdAt",
            p.updated_at as "updatedAt"
        FROM projects p
        JOIN clients c ON p.client_id = c.id
        WHERE p.id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
};


export const getProjectsByClient = async (clientId: number): Promise<ProjectWithClient[]> => {
    const query = `
        SELECT 
            p.id,
            p.client_id as "clientId",
            c.name as "clientName",
            p.name,
            p.logo,
            p.description,
            p.skills,
            p.status,
            p.progress,
            p.budget,
            p.revenue,
            p.start_date as "startDate",
            p.end_date as "endDate",
            p.created_at as "createdAt",
            p.updated_at as "updatedAt"
        FROM projects p
        JOIN clients c ON p.client_id = c.id
        WHERE p.client_id = $1
        ORDER BY p.created_at DESC
    `;
    const result = await pool.query(query, [clientId]);
    return result.rows;
};


export const createProject = async (data: CreateProjectDTO): Promise<Project> => {
    const query = `
        INSERT INTO projects (
            client_id, name, logo, description, skills, status, progress, 
            budget, revenue, start_date, end_date
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
        RETURNING 
            id,
            client_id as "clientId",
            name,
            logo,
            description,
            skills,
            status,
            progress,
            budget,
            revenue,
            start_date as "startDate",
            end_date as "endDate",
            created_at as "createdAt",
            updated_at as "updatedAt"
    `;
    const values = [
        data.clientId,
        data.name,
        data.logo || null,
        data.description || null,
        data.skills || [],
        data.status || 'planning',
        data.progress || 0,
        data.budget || null,
        data.revenue || null,
        data.startDate || null,
        data.endDate || null
    ];
    const result = await pool.query(query, values);
    return result.rows[0];
};

export const updateProject = async (id: number, data: UpdateProjectDTO): Promise<Project | null> => {
    const fields: string[] = [];
    const values: any[] = [];
    let Counter = 1;

    if (data.clientId !== undefined) {
        fields.push(`client_id = $${Counter++}`);
        values.push(data.clientId);
    }
    if (data.name !== undefined) {
        fields.push(`name = $${Counter++}`);
        values.push(data.name);
    }
    if (data.logo !== undefined) {
        fields.push(`logo = $${Counter++}`);
        values.push(data.logo);
    }
    if (data.description !== undefined) {
        fields.push(`description = $${Counter++}`);
        values.push(data.description);
    }
    if (data.skills !== undefined) {
        fields.push(`skills = $${Counter++}`);  
        values.push(data.skills);
    }
    if (data.status !== undefined) {
        fields.push(`status = $${Counter++}`);
        values.push(data.status);
    }
    if (data.progress !== undefined) {
        fields.push(`progress = $${Counter++}`);
        values.push(data.progress);
    }
    if (data.budget !== undefined) {
        fields.push(`budget = $${Counter++}`);
        values.push(data.budget);
    }
    if (data.revenue !== undefined) {
        fields.push(`revenue = $${Counter++}`);
        values.push(data.revenue);
    }
    if (data.startDate !== undefined) {
        fields.push(`start_date = $${Counter++}`);
        values.push(data.startDate);
    }
    if (data.endDate !== undefined) {
        fields.push(`end_date = $${Counter++}`);
        values.push(data.endDate);
    }

    if (fields.length === 0) {
        return null;
    }

    values.push(id);
    const query = `
        UPDATE projects
        SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP
        WHERE id = $${values.length}
        RETURNING 
            id,
            client_id as "clientId",
            name,
            logo,
            description,
            skills,
            status,
            progress,
            budget,
            revenue,
            start_date as "startDate",
            end_date as "endDate",
            created_at as "createdAt",
            updated_at as "updatedAt"
    `;
    const result = await pool.query(query, values);
    return result.rows[0] || null;
};