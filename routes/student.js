const { Router } = require('express');
const router = Router();
const db = require('../database/db'); // Configuración de PostgreSQL

// Obtener todos los estudiantes
router.get('/', async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM Students');
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error fetching students:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Obtener un estudiante por ID
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await db.query('SELECT * FROM Students WHERE id = $1', [id]);
        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error('Error fetching student:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Crear un estudiante
router.post('/', async (req, res) => {
    const { id, name, role } = req.body;
    if (!id || !name || !role) {
        return res.status(400).json({ message: 'id, name y role son requeridos' });
    }
    try {
        const result = await db.query(
            'INSERT INTO Students (id, name, role) VALUES ($1, $2, $3) RETURNING *',
            [id, name, role]
        );
        res.status(201).json({ message: 'Student created successfully', student: result.rows[0] });
    } catch (error) {
        console.error('Error creating student:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Actualizar un estudiante completamente
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, role } = req.body;
    try {
        const result = await db.query(
            'UPDATE Students SET name = $1, role = $2 WHERE id = $3 RETURNING *',
            [name, role, id]
        );
        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json({ message: 'Student updated successfully', student: result.rows[0] });
    } catch (error) {
        console.error('Error updating student:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

// Actualizar parcialmente un estudiante
router.patch('/:id', async (req, res) => {
    const { id } = req.params;
    const fields = [];
    const values = [];
    let idx = 1;

    for (const key in req.body) {
        fields.push(`${key} = $${idx}`);
        values.push(req.body[key]);
        idx++;
    }
    values.push(id);

    if (fields.length === 0) {
        return res.status(400).json({ message: 'No fields to update' });
    }

    try {
        const result = await db.query(
            `UPDATE Students SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`,
            values
        );
        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json({ message: 'Student updated successfully', student: result.rows[0] });
    } catch (error) {
        console.error('Error updating student:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});


router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await db.query('DELETE FROM Students WHERE id = $1 RETURNING *', [id]);
        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json({ message: 'Student deleted successfully', student: result.rows[0] });
    } catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

module.exports = router;
