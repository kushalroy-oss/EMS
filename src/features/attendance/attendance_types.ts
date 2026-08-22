// attendance_types.ts

export interface Attendance {
    id: number;
    employeeId: number;
    date: Date | string;
    checkInTime: Date | string | null;
    checkOutTime: Date | string | null;
    status: 'present' | 'absent' | 'half_day' | 'work_from_home' | 'on_leave';
    workHours: number | null; // derived, may be computed
    monthlyworkingdays: number | null;
    createdAt: Date;
    updatedAt: Date;
}

export interface CreateAttendanceDTO {
    employeeId: number;
    date: Date | string;
    checkInTime?: Date | string | null;
    checkOutTime?: Date | string | null;
    status: 'present' | 'absent' | 'half_day' | 'work_from_home' | 'on_leave';
    monthlyworkingdays?: number | null;
}

export interface UpdateAttendanceDTO {
    checkInTime?: Date | string | null;
    checkOutTime?: Date | string | null;
    status?: 'present' | 'absent' | 'half_day' | 'work_from_home' | 'on_leave';
    monthlyworkingdays?: number | null;
}