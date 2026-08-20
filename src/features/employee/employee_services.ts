import pool from '../../config/database.js'
import { assignSkilltoEmployee } from '../skill/skill_repository.js';

export const getAllEmployees = async()=>{
    console.log("hellooo")
    const result = await pool.query(`Select * from employees`);
    return result.rows;
}
export const getEmployeebyId = async(id:number)=>{
    const result = await pool.query(`Select * from employees where id= $1`,[id]);
    return result.rows[0]||null;
}

export const createEmployee = async(data:any)=>{
   
    const checkEmail = await pool.query(`Select * from employees where company_email= $1`,[data.companyEmail]);
    if (checkEmail.rows.length>0)
    {
        throw new Error('Employee with this email already exists');
    }

    const checkNumber = await pool.query(`Select * from employees where employee_number= $1`,[data.employeeNumber]);
    if (checkNumber.rows.length>0)
    {
        throw new Error('Employee with this number already exists');
    }

    const query = `
        INSERT INTO employees (
            department_id,        
            employee_number,      
            company_email,        
            employment_type,      
            first_name,           
            last_name,            
            date_of_birth,        
            aadhar,
            pan,
            education,
            phone,
            gender,
            location,
            designation,
            about,
            hire_date             
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
        RETURNING *
    `;

    const values = [
    data.departmentId || null, 
    data.employeeNumber,         
    data.companyEmail,         
    data.employmentType,         
    data.firstName,                 
    data.lastName,         
    data.dateOfBirth,              
    data.aadhar,                
    data.pan,                
    data.education || null,         
    data.phone,                 
    data.gender,                 
    data.location || null,         
    data.designation || null,      
    data.about || null,         
    data.hireDate                   
];


    const result = await pool.query(query, values);
    const newEmployee = result.rows[0];


    if(data.skills && data.skills.length > 0){
        for(const skill of data.skills)
        {
           const skillCheck = await pool.query(`Select id from skills where id = $1 and is_active=true`,[skill.skillId])
        
        if(skillCheck.rows.length===0){
            throw new Error(`Skill with id ${skill.skillId} not found or inactive`)
        }
        await assignSkilltoEmployee(newEmployee.id,skill.skillId,skill.proficiency);
    }
}
return newEmployee
}

export const updateEmployee = async(id:number,data:any)=>{

    const existing = await getEmployeebyId(id);
    if(!existing)
    {
        throw new Error('Employee not found')
    }

    if(data.companyEmail){
       const checkEmail = await pool.query(`Select * from employees where company_email= $1 and id != $2`,[data.companyEmail,id]); 

    if(checkEmail.rows.length>0)
    {
        throw new Error('email already taken up by other employee')
    }
}
if(data.employeeNumber){
       const checkNumber = await pool.query(`Select * from employees where employee_number= $1 and id != $2`,[data.employeeNumber,id]); 

    if(checkNumber.rows.length>0)
    {
        throw new Error('Employee Number already taken up by other employee')
    }
}
//dynamic update array
const fields: string[] = [];  
const values: any[] = [];
let Counter = 1;
    if(data.departmentId!==undefined)
    {
        fields.push(`department_id = $${Counter++}`)
        values.push(data.departmentId)
    }
    if (data.employeeNumber !== undefined) 
    {
        fields.push(`employee_number = $${Counter++}`);
        values.push(data.employeeNumber);
    }
    if (data.companyEmail !== undefined) {
        fields.push(`company_email = $${Counter++}`);
        values.push(data.companyEmail);
    }
    if (data.employmentType !== undefined) {
        fields.push(`employment_type = $${Counter++}`);
        values.push(data.employmentType);
    }
    if (data.firstName !== undefined) {
        fields.push(`first_name = $${Counter++}`);
        values.push(data.firstName);
    }
    if (data.lastName !== undefined) {
        fields.push(`last_name = $${Counter++}`);
        values.push(data.lastName);
    }
    if (data.dateOfBirth !== undefined) {
        fields.push(`date_of_birth = $${Counter++}`);
        values.push(data.dateOfBirth);
    }
    if (data.aadhar !== undefined) {
        fields.push(`aadhar = $${Counter++}`);
        values.push(data.aadhar);
    }
    if (data.pan !== undefined) {
        fields.push(`pan = $${Counter++}`);
        values.push(data.pan);
    }
    if (data.education !== undefined) {
        fields.push(`education = $${Counter++}`);
        values.push(data.education);
    }
    if (data.phone !== undefined) {
        fields.push(`phone = $${Counter++}`);
        values.push(data.phone);
    }
    if (data.gender !== undefined) {
        fields.push(`gender = $${Counter++}`);
        values.push(data.gender);
    }
    if (data.location !== undefined) {
        fields.push(`location = $${Counter++}`);
        values.push(data.location);
    }
    if (data.designation !== undefined) {
        fields.push(`designation = $${Counter++}`);
        values.push(data.designation);
    }
    if (data.about !== undefined) {
        fields.push(`about = $${Counter++}`);
        values.push(data.about);
    }
    if (data.hireDate !== undefined) {
        fields.push(`hire_date = $${Counter++}`);
        values.push(data.hireDate);
    }
    if (data.availabilityStatus !== undefined) {
        fields.push(`availability_status = $${Counter++}`);
        values.push(data.availabilityStatus);
    }
    if (fields.length === 0) {
        throw new Error('No fields to update');
    }

values.push(id);

const query = `UPDATE employees SET ${fields.join(',')},updated_at = CURRENT_TIMESTAMP WHERE id = $${values.length}
RETURNING *`;

const result = await pool.query(query, values);
return result.rows[0];
}

export const getEmployeeSkills = async (employeeId: number) => {
    const result = await pool.query(
        `SELECT 
            es.id,
            es.skill_id as "skillId",
            es.proficiency,
            s.name as "skillName",
            s.category as "skillCategory",
            s.description as "skillDescription"
        FROM employee_skills es
        JOIN skills s ON es.skill_id = s.id
        WHERE es.employee_id = $1
        ORDER BY s.name ASC`,
        [employeeId]
    );
    return result.rows;
};