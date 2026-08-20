// src/shared/middlewares/upload.middleware.ts

import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Ensure uploads directory exists
const uploadDir = './uploads/projects';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueName = `${Date.now()}-${file.originalname}`;
        cb(null, uniqueName);
    }
});



// ACCEPT ALL FILES (for testing)
const fileFilter = (req: any, file: any, cb: any) => {
    console.log('File MIME type:', file.mimetype);  // ✅ Debug: See what MIME type is being sent
    cb(null, true);  // Accept all files
};

// Multer instance
export const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 25 * 1024 * 1024 // 25MB max
    }
});

// Single file upload middleware for project logo
export const uploadProjectLogo = upload.single('logo');