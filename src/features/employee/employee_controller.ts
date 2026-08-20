import { Request, Response } from 'express';
import * as employeeService from './employee_services.js';
import { sendSuccess } from '../../shared/utils/responseHandler.js';


export const getAllEmployees = async (req: Request, res: Response) => {
    console.log("getAllEmployees called");
    const employees = await employeeService.getAllEmployees();
    sendSuccess(res, employees, 'Employees fetched successfully');
};
export const getEmployeebyId = async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    if(isNaN(id) || !Number.isInteger(id) || id <= 0){
        return res.status(400).json({
            success:false,
            message:'Invalid employee ID'     
        });
    }
    const employee = await employeeService.getEmployeebyId(id);

    if (!employee) {
        return res.status(404).json({
            success: false,
            message: 'Employee not found'
        });
    }
    sendSuccess(res, employee, 'Employee fetched successfully');
};


export const createEmployee = async (req: Request, res: Response) => {
    console.log("hello")
    const employeeData = req.body;

    // Basic validations
    if (!employeeData.firstName) {
        return res.status(400).json({
            success: false,
            message: 'First name is required'
        });
    }
    if (!employeeData.lastName) {
        return res.status(400).json({
            success: false,
            message: 'Last name is required'
        });
    }
    if (!employeeData.companyEmail) {
        return res.status(400).json({
            success: false,
            message: 'Email is required'
        });
    }
    if (!employeeData.employeeNumber) {
        return res.status(400).json({
            success: false,
            message: 'Employee number is required'
        });
    }

    const newEmployee = await employeeService.createEmployee(employeeData)
    sendSuccess(res, newEmployee, 'Employee created successfully', 201);

}

export const updateEmployee = async (req: Request, res: Response) => {
    const id = parseInt(String(req.params.id));

    if(isNaN(id)){
       return res.status(400).json({
            success: false,
            message: 'Invalid employee ID'
        });
    }
    try{
        const updated = await employeeService.updateEmployee(id,req.body);
        sendSuccess(res,updated,'Employee updated successfully')
    }catch(error:any)
    {
        const status = error.message === 'Employee not found' ? 404 : 400;
        res.status(status).json({
            success: false,
            message: error.message
        });
    }
}

export const getEmployeeSkills = async(req:Request,res:Response)=>{
    const id = Number(req.params.id)

    if(isNaN(id) || !Number.isInteger(id) || id<=0){
        return res.status(400).json({
            success:false,
            message:'Invalid employee ID'
        });
    }

    const employee= await employeeService.getEmployeebyId(id);
    if(!employee){
        return res.status(404).json({
            success:false,
            message:'Employee not found'
        });
    }

    const skills = await employeeService.getEmployeeSkills(id);
    sendSuccess(res,skills,'Employee skills fetched successfully');
}

