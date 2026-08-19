import * as repository from './skill_repository.js'
import { Skill } from './skill_types.js';

export const getAllSkills = async (): Promise<Skill[]> => {
    return await repository.getAllSkills();  
};