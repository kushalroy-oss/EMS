import pool from '../../config/database'
import {Skill} from './skill_types'

export const getAllSkills = async():Promise<Skill[]>=>{
    const query = `
        SELECT 
            id,
            name,
            category,
            description,
            is_active as "isActive",
            created_at as "createdAt",
            updated_at as "updatedAt"
        FROM skills
        WHERE is_active = true
        ORDER BY name ASC
    `;
    const result = await pool.query(query);
    return result.rows;
}


export const assignSkilltoEmployee = async(employeeId:number,skillId:number,proficiency:number)=>{
    const query = `INSERT INTO employee_skills (employee_id, skill_id, proficiency)
        VALUES ($1, $2, $3)
        ON CONFLICT (employee_id, skill_id) 
        DO UPDATE SET proficiency = $3, updated_at = CURRENT_TIMESTAMP
        RETURNING 
            id,
            employee_id as "employeeId",
            skill_id as "skillId",
            proficiency,
            created_at as "createdAt",
            updated_at as "updatedAt"`;
    const result = await pool.query(query,[employeeId,skillId,proficiency])
    return result.rows[0];
}

export const getEmployeeSkills = async(employeeId:number)=>{
    const query = `SELECT 
            es.id,
            es.employee_id as "employeeId",
            es.skill_id as "skillId",
            es.proficiency,
            s.name as "skillName",
            s.category as "skillCategory",
            s.description as "skillDescription",
            es.created_at as "createdAt",
            es.updated_at as "updatedAt"
        FROM employee_skills es
        JOIN skills s ON es.skill_id = s.id
        WHERE es.employee_id = $1
        ORDER BY s.name ASC`;

const result = await pool.query(query,[employeeId]);
return result.rows;
}