import { Request, Response } from 'express';
import * as clientService from './client_services.js';
import { sendSuccess } from '../../shared/utils/responseHandler.js';

export const getAllClients = async (req: Request, res: Response) => {
    const clients = await clientService.getAllClients();
    sendSuccess(res, clients, 'Clients fetched successfully');
};

export const getClientById = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string);
    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid client ID'
        });
    }
    const client = await clientService.getClientById(id);
    sendSuccess(res, client, 'Client fetched successfully');
};

// NEW: Create a client
export const createClient = async (req: Request, res: Response) => {
    const clientData = req.body;
    const newClient = await clientService.createClient(clientData);
    sendSuccess(res, newClient, 'Client created successfully', 201);
};