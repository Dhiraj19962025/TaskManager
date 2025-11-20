// backend/controllers/taskController.js

const Task = require('../models/Task');
const mongoose = require('mongoose');

// @desc    Get all tasks
// @route   GET /api/tasks
const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({}).sort({ createdAt: -1 }); // Get all tasks, sorted newest first
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new task
// @route   POST /api/tasks
const createTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;

        // Basic validation handled by Mongoose schema 'required'
        const task = await Task.create({ title, description, status });
        res.status(201).json(task);
    } catch (error) {
        // Handle Mongoose validation error (400 Bad Request)
        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: 'Server error: Could not create task' });
    }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
const updateTask = async (req, res) => {
    const { id } = req.params;

    // Check if ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ message: 'Invalid Task ID' });
    }

    try {
        const task = await Task.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true } // Return the updated document and run schema validators
        );

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json(task);
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: error.message });
        }
        res.status(500).json({ message: 'Server error: Could not update task' });
    }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ message: 'Invalid Task ID' });
    }

    try {
        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        // Send a 204 No Content for a successful deletion, or a 200 with a message
        res.status(200).json({ message: 'Task successfully deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Server error: Could not delete task' });
    }
};

// @desc    Get a single task
// @route   GET /api/tasks/:id
const getSingleTask = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json({ message: 'Invalid Task ID' });
    }

    try {
        const task = await Task.findById(id);

        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        res.status(200).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Server error: Could not retrieve task' });
    }
};

module.exports = {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
    getSingleTask
};