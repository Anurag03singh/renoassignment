import pool from '../database/connection.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { fallbackOperations } from '../fallback-data.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get all schools
export const getAllSchools = async (req, res) => {
  try {
    let schools;
    
    if (req.app.locals.isDatabaseAvailable) {
      const [rows] = await pool.execute('SELECT * FROM schools ORDER BY created_at DESC');
      schools = rows.map(school => ({
        ...school,
        image: school.image ? `http://localhost:5000/images/${school.image}` : null
      }));
    } else {
      // Use fallback data
      schools = fallbackOperations.getAllSchools();
    }
    
    res.json({
      success: true,
      data: schools,
      fallbackMode: !req.app.locals.isDatabaseAvailable
    });
  } catch (error) {
    console.error('Error fetching schools:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching schools',
      error: error.message
    });
  }
};

// Get school by ID
export const getSchoolById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.execute('SELECT * FROM schools WHERE id = ?', [id]);
    
    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'School not found'
      });
    }
    
    const school = rows[0];
    if (school.image) {
      school.image = `http://localhost:5000/images/${school.image}`;
    }
    
    res.json({
      success: true,
      data: school
    });
  } catch (error) {
    console.error('Error fetching school:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching school',
      error: error.message
    });
  }
};

// Create new school
export const createSchool = async (req, res) => {
  try {
    const { name, address, city, state, contact, email_id } = req.body;
    
    // Validate required fields
    if (!name || !address || !city || !state || !contact || !email_id) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email_id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }
    
    // Validate contact number (10 digits)
    const contactRegex = /^\d{10}$/;
    if (!contactRegex.test(contact)) {
      return res.status(400).json({
        success: false,
        message: 'Contact must be a 10-digit number'
      });
    }
    
    let school;
    
    if (req.app.locals.isDatabaseAvailable) {
      // Use MySQL database
      const imageName = req.file ? req.file.filename : null;
      
      const insertQuery = `
        INSERT INTO schools (name, address, city, state, contact, email_id, image)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
      
      const [result] = await pool.execute(insertQuery, [
        name, address, city, state, contact, email_id, imageName
      ]);
      
      // Fetch the created school
      const [newSchool] = await pool.execute('SELECT * FROM schools WHERE id = ?', [result.insertId]);
      
      school = newSchool[0];
      if (school.image) {
        school.image = `http://localhost:5000/images/${school.image}`;
      }
    } else {
      // Use fallback data
      const imageName = req.file ? req.file.filename : 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop&crop=center';
      
      school = fallbackOperations.createSchool({
        name, address, city, state, contact, email_id,
        image: req.file ? `http://localhost:5000/images/${imageName}` : imageName
      });
    }
    
    res.status(201).json({
      success: true,
      message: 'School created successfully',
      data: school,
      fallbackMode: !req.app.locals.isDatabaseAvailable
    });
  } catch (error) {
    console.error('Error creating school:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating school',
      error: error.message
    });
  }
};

// Update school
export const updateSchool = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, address, city, state, contact, email_id } = req.body;
    
    // Check if school exists
    const [existingSchool] = await pool.execute('SELECT * FROM schools WHERE id = ?', [id]);
    if (existingSchool.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'School not found'
      });
    }
    
    // Get image filename if uploaded, otherwise keep existing
    const imageName = req.file ? req.file.filename : existingSchool[0].image;
    
    const updateQuery = `
      UPDATE schools 
      SET name = ?, address = ?, city = ?, state = ?, contact = ?, email_id = ?, image = ?
      WHERE id = ?
    `;
    
    await pool.execute(updateQuery, [
      name, address, city, state, contact, email_id, imageName, id
    ]);
    
    // Fetch updated school
    const [updatedSchool] = await pool.execute('SELECT * FROM schools WHERE id = ?', [id]);
    
    const school = updatedSchool[0];
    if (school.image) {
      school.image = `http://localhost:5000/images/${school.image}`;
    }
    
    res.json({
      success: true,
      message: 'School updated successfully',
      data: school
    });
  } catch (error) {
    console.error('Error updating school:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating school',
      error: error.message
    });
  }
};

// Delete school
export const deleteSchool = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if school exists
    const [existingSchool] = await pool.execute('SELECT * FROM schools WHERE id = ?', [id]);
    if (existingSchool.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'School not found'
      });
    }
    
    await pool.execute('DELETE FROM schools WHERE id = ?', [id]);
    
    res.json({
      success: true,
      message: 'School deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting school:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting school',
      error: error.message
    });
  }
};