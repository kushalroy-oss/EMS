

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