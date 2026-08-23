import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import departmentRoutes from './features/departments/department_routes.js';
import employeeRoutes from './features/employee/employee_routes.js';
import skillRoutes from './features/skill/skill_routes.js'
import clientRoutes from './features/client/client_routes.js'
import projectRoutes from './features/project/project_routes.js'
import projectAssignmentRoutes from './features/project_assignments/project_assignments_routes.js';
import { errorHandler } from './shared/middlewares/errorHandler.js';
import path from 'path';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware feature
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/departments', departmentRoutes);
app.use('/api/employees',employeeRoutes);
app.use('/api/skills',skillRoutes)
app.use('/api/clients',clientRoutes)
app.use('/api/projects',projectRoutes)
app.use('/api/project-assignments', projectAssignmentRoutes);

app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));



// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Error Handler 
app.use(errorHandler);


app.listen(port, () => {
  console.log(` Server running at http://localhost:${port}`);
});