// leaves_validations.ts

import Joi from 'joi';

export const LEAVE_TYPES = ['sick', 'casual', 'earned', 'unpaid', 'maternity', 'paternity'];
export const LEAVE_STATUSES = ['pending', 'approved', 'rejected', 'cancelled'];

// Helper to validate date range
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

// (Optional) If status is 'approved', require approvedById
const validateApprovedStatus = (value: any, helpers: Joi.CustomHelpers) => {
    if (value.status === 'approved' && !value.approvedById) {
        return helpers.error('any.invalid', { message: 'approvedById is required when status is "approved"' });
    }
    return value;
};

export const createLeaveSchema = Joi.object({
    employeeId: Joi.number().integer().positive().required(),
    leaveType: Joi.string().valid(...LEAVE_TYPES).required(),
    startDate: Joi.date().iso().required(),
    endDate: Joi.date().iso().required(),
    reason: Joi.string().optional().allow('', null),
    status: Joi.string().valid(...LEAVE_STATUSES).optional().default('pending'),
    approvedById: Joi.number().integer().positive().allow(null).optional()
})
.custom(validateDateRange, 'Date range validation')
.custom(validateApprovedStatus, 'Approved status validation'); // NEW

export const updateLeaveSchema = Joi.object({
    leaveType: Joi.string().valid(...LEAVE_TYPES).optional(),
    startDate: Joi.date().iso().optional(),
    endDate: Joi.date().iso().optional(),
    reason: Joi.string().optional().allow('', null),
    status: Joi.string().valid(...LEAVE_STATUSES).optional(),
    approvedById: Joi.number().integer().positive().allow(null).optional()
})
.custom(validateDateRange, 'Date range validation')
.custom(validateApprovedStatus, 'Approved status validation'); // NEW

export const leaveQuerySchema = Joi.object({
    employeeId: Joi.number().integer().positive().optional(),
    status: Joi.string().valid(...LEAVE_STATUSES).optional(),
    leaveType: Joi.string().valid(...LEAVE_TYPES).optional(),
    dateFrom: Joi.date().iso().optional(),
    dateTo: Joi.date().iso().optional(),
    page: Joi.number().integer().min(1).optional(),
    limit: Joi.number().integer().min(1).max(100).optional()
});