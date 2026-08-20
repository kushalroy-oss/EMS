

export type ProjectStatus = 'planning' | 'active' | 'on_hold' | 'completed' | 'cancelled';

export interface Project {
    id: number;
    clientId: number;
    name: string;
    logo: string;
    description: string;
    skills: string[];
    status: ProjectStatus;
    progress: number;
    budget: number;
    revenue: number;
    startDate: Date | string;
    endDate: Date | string;
    createdAt: Date;
    updatedAt: Date;
}

export interface ProjectWithClient extends Project {
    clientName: string;
}

export interface CreateProjectDTO {
    clientId: number;
    name: string;
    logo?: string;
    description?: string;
    skills?: string[];
    status?: ProjectStatus;
    progress?: number;
    budget?: number;
    revenue?: number;
    startDate?: Date | string;
    endDate?: Date | string;
}

export interface UpdateProjectDTO {
    clientId?: number;
    name?: string;
    logo?: string;
    description?: string;
    skills?: string[];
    status?: ProjectStatus;
    progress?: number;
    budget?: number;
    revenue?: number;
    startDate?: Date | string;
    endDate?: Date | string;
}