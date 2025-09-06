import express from 'express';
import {
  getAllSchools,
  getSchoolById,
  createSchool,
  updateSchool,
  deleteSchool
} from '../controllers/schoolController.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// GET /api/schools - Get all schools
router.get('/', getAllSchools);

// GET /api/schools/:id - Get school by ID
router.get('/:id', getSchoolById);

// POST /api/schools - Create new school (with image upload)
router.post('/', upload.single('image'), createSchool);

// PUT /api/schools/:id - Update school (with image upload)
router.put('/:id', upload.single('image'), updateSchool);

// DELETE /api/schools/:id - Delete school
router.delete('/:id', deleteSchool);

export default router;