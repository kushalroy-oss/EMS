import * as repository from './client_repository.js';
import { Client } from './client_types.js';

export const getAllClients = async (): Promise<Client[]> => {
    return await repository.getAllClients();
};

export const getClientById = async (id: number): Promise<Client> => {
    const client = await repository.getClientById(id);
    if (!client) {
        const error = new Error('Client not found');
        (error as any).statusCode = 404;
        throw error;
    }
    return client;
};

// NEW: Create a client with basic validation
export const createClient = async (data: any): Promise<Client> => {
    // Simple validation
    if (!data.name) {
        const error = new Error('Client name is required');
        (error as any).statusCode = 400;
        throw error;
    }
    // (Optional) Check for duplicate name here if needed
    return await repository.createClient(data);
};