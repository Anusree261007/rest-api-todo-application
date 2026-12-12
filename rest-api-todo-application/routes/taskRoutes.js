const express = require('express');
const Task = require('../models/Task');
const router = express.Router();

// GET /api/tasks — list tasks (newest first)
router.get('/', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Unable to fetch tasks' });
  }
});

// POST /api/tasks — create a task
router.post('/', async (req, res) => {
  try {
    const title = (req.body.title || '').trim();
    if (!title) return res.status(400).json({ message: 'Task title is required' });
    const task = await Task.create({
      title,
      description: req.body.description || '',
      dueDate: req.body.dueDate || null
    });
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ message: error.message || 'Unable to create task' });
  }
});

// PATCH /api/tasks/:id — update task fields or completion
router.patch('/:id', async (req, res) => {
  try {
    const updates = {};
    if (typeof req.body.title === 'string') updates.title = req.body.title.trim();
    if (typeof req.body.description === 'string') updates.description = req.body.description;
    if (typeof req.body.completed === 'boolean') updates.completed = req.body.completed;
    if (req.body.dueDate !== undefined) updates.dueDate = req.body.dueDate || null;
    if (updates.title === '') return res.status(400).json({ message: 'Task title cannot be empty' });

    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true, runValidators: true
    });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (error) {
    res.status(400).json({ message: 'Invalid task ID or data' });
  }
});

// DELETE /api/tasks/:id — delete a task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted successfully', id: task._id });
  } catch (error) {
    res.status(400).json({ message: 'Invalid task ID' });
  }
});

module.exports = router;
