import Joi from 'joi';

export const PROJECT_STATUSES = ['planning', 'active', 'on_hold', 'completed', 'cancelled'];

const skillsSchema = Joi.alternatives().try(
    Joi.array().items(Joi.string().trim()).optional(),
    Joi.string().optional()
);

export const createProjectSchema = Joi.object({
clientId: Joi.number().required().integer().positive(),
name: Joi.string().required().trim().min(2).max(255),
logo: Joi.string().optional().trim().allow(''),
description: Joi.string().optional().trim().allow(''),
skills: skillsSchema,
status: Joi.string().optional().valid(...PROJECT_STATUSES).default('planning'),
progress: Joi.number().optional().min(0).max(100).default(0),
budget: Joi.number().optional().min(0),
revenue: Joi.number().optional().min(0),
startDate: Joi.date().optional().iso().allow(null),
endDate: Joi.date().optional().iso().allow(null).min(Joi.ref('startDate')).messages({ 'date.min': 'End date must be after start date' })  
})

export const updateProjectSchema = Joi.object({
clientId: Joi.number().optional().integer().positive(),
name: Joi.string().optional().trim().min(2).max(255),
logo: Joi.string().optional().trim().allow(''),
description: Joi.string().optional().trim().allow(''),
skills: skillsSchema,
status: Joi.string().optional().valid(...PROJECT_STATUSES),
progress: Joi.number().optional().min(0).max(100),
budget: Joi.number().optional().min(0),
revenue: Joi.number().optional().min(0),
startDate: Joi.date().optional().iso().allow(null),
endDate: Joi.date().optional().iso().allow(null)
});