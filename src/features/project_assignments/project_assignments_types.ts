export type AssignmentRole = 'developer' | 'lead' | 'qa' | 'designer' | 'project_manager' | 'business_analyst';
export type AssignmentStatus = 'active' | 'completed' | 'removed';

export interface ProjectAssignment {
    id: number;
    employeeId: number;
    projectId: number;
    role: AssignmentRole;
    status: AssignmentStatus;
    startDate: Date | string | null;
    endDate: Date | string | null;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateAssignmentDTO {
    employeeId: number;
    projectId: number;
    role: AssignmentRole;
    status?: AssignmentStatus;          // default 'active'
    startDate?: Date | string | null;
    endDate?: Date | string | null;
}

export interface UpdateAssignmentDTO {
    role?: AssignmentRole;
    status?: AssignmentStatus;
    startDate?: Date | string | null;
    endDate?: Date | string | null;
}