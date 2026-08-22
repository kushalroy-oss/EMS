// leaves_types.ts

export interface Leave {
    id: number;
    employeeId: number;
    leaveType: 'sick' | 'casual' | 'earned' | 'unpaid' | 'maternity' | 'paternity';
    startDate: Date | string;
    endDate: Date | string;
    totalDays: number;
    reason: string | null;
    status: 'pending' | 'approved' | 'rejected' | 'cancelled';
    approvedById: number | null;
    appliedAt: Date;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateLeaveDTO {
    employeeId: number;
    leaveType: 'sick' | 'casual' | 'earned' | 'unpaid' | 'maternity' | 'paternity';
    startDate: Date | string;
    endDate: Date | string;
    reason?: string | null;
    status?: 'pending' | 'approved' | 'rejected' | 'cancelled'; // optional, default pending
    approvedById?: number | null;
}

export interface UpdateLeaveDTO {
    leaveType?: 'sick' | 'casual' | 'earned' | 'unpaid' | 'maternity' | 'paternity';
    startDate?: Date | string;
    endDate?: Date | string;
    reason?: string | null;
    status?: 'pending' | 'approved' | 'rejected' | 'cancelled';
    approvedById?: number | null;
}