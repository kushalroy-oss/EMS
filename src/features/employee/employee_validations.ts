import Joi from 'joi'

export const EMPLOYMENT_TYPES = ['full_time','part_time','contract','intern']
export const GENDER_TYPES = ['Male','Female','Other']
export const AVAILABILITY_STATUSES = ['available','allocated','on_leave','unavailable']

export const skillSchema = Joi.object({

skillId: Joi.number().required().integer().positive(),
proficiency: Joi.number().required().integer().min(1).max(5)

})

export const createEmployeeSchema = Joi.object({

//Required Fields
employeeNumber: Joi.string().required().trim().min(3).max(20),
companyEmail: Joi.string().required().email().trim().lowercase(),
employmentType: Joi.string().required().valid(...EMPLOYMENT_TYPES),
firstName: Joi.string().required().trim().min(2).max(50),
lastName: Joi.string().required().trim().min(2).max(50),
dateOfBirth: Joi.date().required().iso().max('now'),
aadhar: Joi.number().required().integer().min(100000000000).max(999999999999),
pan: Joi.string().required().trim().uppercase().length(10),
phone: Joi.string().required().trim().pattern(/^[0-9]{10}$/),
gender: Joi.string().required().valid(...GENDER_TYPES),
hireDate: Joi.date().required().iso().max('now'),

//Optional Fields
departmentId: Joi.number().integer().allow(null).optional(),
education: Joi.string().optional().trim().allow(''),
location: Joi.string().optional().trim().allow(''),
designation: Joi.string().optional().trim().allow(''),
about: Joi.string().optional().trim().allow(''),
availabilityStatus: Joi.string().optional().valid(...AVAILABILITY_STATUSES).default('available'),
skills: Joi.array().items(skillSchema).optional()
})

export const updateEmployeeSchema = Joi.object({
//All are optional fields
 departmentId: Joi.number().integer().allow(null).optional(),
employeeNumber: Joi.string().optional().trim().min(3).max(20),
companyEmail: Joi.string().optional().email().trim().lowercase(),
employmentType: Joi.string().optional().valid(...EMPLOYMENT_TYPES),
firstName: Joi.string().optional().trim().min(2).max(50),
lastName: Joi.string().optional().trim().min(2).max(50),
dateOfBirth: Joi.date().optional().iso().max('now'),
aadhar: Joi.number().optional().integer().min(100000000000).max(999999999999),
pan: Joi.string().optional().trim().uppercase().length(10),
phone: Joi.string().optional().trim().pattern(/^[0-9]{10}$/),
gender: Joi.string().optional().valid(...GENDER_TYPES),
hireDate: Joi.date().optional().iso().max('now'),
education: Joi.string().optional().trim().allow(''),
location: Joi.string().optional().trim().allow(''),
designation: Joi.string().optional().trim().allow(''),
about: Joi.string().optional().trim().allow(''),
availabilityStatus: Joi.string().optional().valid(...AVAILABILITY_STATUSES),
skills: Joi.array().items(skillSchema).optional()

})

