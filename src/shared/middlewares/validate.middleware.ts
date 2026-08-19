
import { Request, Response, NextFunction } from 'express';
import { Schema } from 'joi';

/**
 * Validation Middleware
 * 
 * This middleware validates incoming request data against a Joi schema.
 * If validation fails, it returns a 400 error with detailed error messages.
 * If validation passes, it proceeds to the next middleware/controller.
 * 
 * @param schema - Joi validation schema
 * @returns Express middleware function
 */
export const validate = (schema: Schema) => {
    return (req: Request, res: Response, next: NextFunction) => {
        console.log('Validation Middleware: Validating request body against schema...');
        // Validate the request body against the schema
        const { error } = schema.validate(req.body, {
            abortEarly: false,    // Return ALL errors, not just the first one
            stripUnknown: true    // Remove fields that are not defined in the schema
        });

        // If there are validation errors, return them to the client
        if (error) {
            const errors = error.details.map((detail) => ({
                field: detail.path.join('.'),
                message: detail.message
            }));

            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors
            });
        }

        // If validation passes, continue to the next middleware/controller
        next();
    };
};