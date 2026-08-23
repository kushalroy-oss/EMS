import pool from '../../config/database.js';
import { Client } from './client_types.js';

export const getAllClients = async (): Promise<Client[]> => {
    const query = `
        SELECT 
            id,
            name,
            logo,
            industry,
            contact_email as "contactEmail",
            contact_phone as "contactPhone",
            country,
            created_at as "createdAt",
            updated_at as "updatedAt"
        FROM clients
        ORDER BY name ASC
    `;
    const result = await pool.query(query);
    return result.rows;
};

export const getClientById = async (id: number): Promise<Client | null> => {
    const query = `
        SELECT 
            id,
            name,
            logo,
            industry,
            contact_email as "contactEmail",
            contact_phone as "contactPhone",
            country,
            created_at as "createdAt",
            updated_at as "updatedAt"
        FROM clients
        WHERE id = $1
    `;
    const result = await pool.query(query, [id]);
    return result.rows[0] || null;
};

// NEW: Create a client
export const createClient = async (data: any): Promise<Client> => {
    const { name, logo, industry, contactEmail, contactPhone, country } = data;
    const query = `
        INSERT INTO clients (name, logo, industry, contact_email, contact_phone, country)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING 
            id,
            name,
            logo,
            industry,
            contact_email as "contactEmail",
            contact_phone as "contactPhone",
            country,
            created_at as "createdAt",
            updated_at as "updatedAt"
    `;
    const values = [name, logo || null, industry || null, contactEmail || null, contactPhone || null, country || null];
    const result = await pool.query(query, values);
    return result.rows[0];
};