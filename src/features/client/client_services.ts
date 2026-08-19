

import * as repository from './client_repository.js';
import { Client } from './client_types.js';


export const getAllClients = async (): Promise<Client[]> =>
{
    return await repository.getAllClients();
};


export const getClientById = async (id: number): Promise<Client> => 
{
    const client = await repository.getClientById(id);
    if (!client) {
        throw new Error('Client not found');
    }
    return client;
};