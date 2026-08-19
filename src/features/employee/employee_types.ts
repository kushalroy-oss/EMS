export interface Employee {
    id: number;              
    departmentId: number | null;   
    employeeNumber: string;
    companyEmail: string;
    employmentType: string;  // full_time, part_time, contract, intern
    firstName: string;
    lastName: string;
    dateOfBirth: Date | string;
    aadhar: number;
    pan: string;
    education: string;
    phone: string;
    gender: string;
    location: string;
    designation: string;
    about: string;
    hireDate: Date | string;
    availabilityStatus: string;
    createdAt: Date;
    updatedAt: Date;
}


export interface CreateEmployeeDTO {
    departmentId?: number|null;    // Required
    employeeNumber: string;        // Required
    companyEmail: string;          // Required
    employmentType: string;        // Required
    firstName: string;             // Required
    lastName: string;              // Required
    dateOfBirth: Date | string;    // Required
    aadhar: number;                // Required
    pan: string;                   // Required
    education?: string;            // Optional
    phone: string;                 // Required
    gender: string;                // Required
    location?: string;             // Optional
    designation?: string;          // Optional
    about?: string;                // Optional
    hireDate: Date | string;       // Required
    skills?: EmployeeSkillInput[]
}

export interface EmployeeSkillInput{
    skillId:number;
    proficiency:number;
}


export interface UpdateEmployeeDTO {
    departmentId?: number | null;
    employeeNumber?: string;
    companyEmail?: string;
    employmentType?: string;
    firstName?: string;
    lastName?: string;
    dateOfBirth?: Date | string;
    aadhar?: number;
    pan?: string;
    education?: string;
    phone?: string;
    gender?: string;
    location?: string;
    designation?: string;
    about?: string;
    hireDate?: Date | string;
    availabilityStatus?: string;
    skills?: EmployeeSkillInput[];
}

