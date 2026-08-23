import Joi from 'joi';

export const ASSIGNMENT_ROLES = ['developer', 'lead', 'qa', 'designer', 'project_manager', 'business_analyst'] as const;
export const ASSIGNMENT_STATUSES = ['active', 'completed', 'removed'] as const;

// Base schema with common fields
const baseAssignmentSchema = {
    role: Joi.string().valid(...ASSIGNMENT_ROLES).optional(),
    status: Joi.string().valid(...ASSIGNMENT_STATUSES).optional().default('active'),
    startDate: Joi.date().iso().allow(null).optional(),
    endDate: Joi.date().iso().allow(null).optional(),
};

// Custom validator for date range
const validateDateRange = (value: any, helpers: Joi.CustomHelpers) => {
    if (value.startDate && value.endDate) {
        const start = new Date(value.startDate);
        const end = new Date(value.endDate);
        if (start > end) {
            return helpers.error('any.invalid', { message: 'startDate must be before or equal to endDate' });
        }
    }
    return value;
};

export const createAssignmentSchema = Joi.object({
    employeeId: Joi.number().integer().positive().required(),
    projectId: Joi.number().integer().positive().required(),
    ...baseAssignmentSchema,
    role: Joi.string().valid(...ASSIGNMENT_ROLES).required(),  // override to required
}).custom(validateDateRange, 'Date range validation');

export const updateAssignmentSchema = Joi.object({
    ...baseAssignmentSchema
}).custom(validateDateRange, 'Date range validation');

export const assignmentQuerySchema = Joi.object({
    employeeId: Joi.number().integer().positive().optional(),
    projectId: Joi.number().integer().positive().optional(),
    status: Joi.string().valid(...ASSIGNMENT_STATUSES).optional(),
    role: Joi.string().valid(...ASSIGNMENT_ROLES).optional(),
    page: Joi.number().integer().min(1).optional(),
    limit: Joi.number().integer().min(1).max(100).optional()
});