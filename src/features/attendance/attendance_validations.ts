// attendance_validations.ts

import Joi from 'joi';

export const ATTENDANCE_STATUSES = ['present', 'absent', 'half_day', 'work_from_home', 'on_leave'];

const baseAttendanceSchema = {
    checkInTime: Joi.date().iso().allow(null).optional(),
    checkOutTime: Joi.date().iso().allow(null).optional(),
    status: Joi.string().valid(...ATTENDANCE_STATUSES).optional(),
    monthlyworkingdays: Joi.number().integer().min(0).allow(null).optional()
};

// Custom function to validate checkOut > checkIn
const validateCheckTimes = (value: any, helpers: Joi.CustomHelpers) => {
    if (value.checkInTime && value.checkOutTime) {
        const inTime = new Date(value.checkInTime);
        const outTime = new Date(value.checkOutTime);
        if (outTime <= inTime) {
            return helpers.error('any.invalid', { message: 'checkOutTime must be after checkInTime' });
        }
    }
    return value;
};

export const createAttendanceSchema = Joi.object({
    employeeId: Joi.number().integer().positive().required(),
    date: Joi.date().iso().required(),
    ...baseAttendanceSchema,
    status: Joi.string().valid(...ATTENDANCE_STATUSES).required(), // override to make required
}).custom(validateCheckTimes, 'Check-in/out time validation');

export const updateAttendanceSchema = Joi.object({
    ...baseAttendanceSchema
}).custom(validateCheckTimes, 'Check-in/out time validation');

export const attendanceQuerySchema = Joi.object({
    employeeId: Joi.number().integer().positive().optional(),
    date: Joi.date().iso().optional(),
    status: Joi.string().valid(...ATTENDANCE_STATUSES).optional(),
    dateFrom: Joi.date().iso().optional(),
    dateTo: Joi.date().iso().optional(),
    page: Joi.number().integer().min(1).optional(),
    limit: Joi.number().integer().min(1).max(100).optional()
});