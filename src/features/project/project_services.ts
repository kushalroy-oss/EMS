import * as repository from './project_repository.js';
import { Project, ProjectWithClient, CreateProjectDTO, UpdateProjectDTO } from './project_types.js';
import {getClientById} from '../client/client_services.js'
import pool from '../../config/database.js';


//validation for skills
const validateSkills = async (skills: string[] | undefined): Promise<void> => {
    if (!skills || skills.length === 0) {
        return;
    }

    const result = await pool.query(
        `SELECT name FROM skills WHERE name = ANY($1::text[])`,
        [skills]
    );

    const existingSkills = result.rows.map((row) => row.name);
    const missingSkills = skills.filter((skill) => !existingSkills.includes(skill));

    if (missingSkills.length > 0) {
        throw new Error(
            `Skill(s) not found in master list: ${missingSkills.join(', ')}`
        );
    }
};




export const getAllProjects = async(): Promise<ProjectWithClient[]>=>{
    return await repository.getAllProjects()
};

export const getProjectById = async(id:number): Promise<ProjectWithClient> =>{
const project = await repository.getProjectById(id);
if(!project){
    throw new Error('Project not found');
}
return project;
}

export const getProjectsByClient = async(clientId:number): Promise<ProjectWithClient[]> =>{
    return await repository.getProjectsByClient(clientId);
}

export const createProject = async(data:CreateProjectDTO): Promise<Project> =>{
    await getClientById(data.clientId);
    await validateSkills(data.skills);
    return await repository.createProject(data);
}

export const updateProject = async (id: number, data: UpdateProjectDTO): Promise<Project> => {
  
    await getProjectById(id);

    if (data.clientId) {
        await getClientById(data.clientId);
    }
    if (data.skills !== undefined) {
        await validateSkills(data.skills); 
    }
    const updated = await repository.updateProject(id, data);
    if (!updated) {
        throw new Error('Failed to update project');
    }
    return updated;
};