// backend/routes/taskRoutes.js

const express = require('express');
const router = express.Router();
const {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
    getSingleTask
} = require('../controllers/taskController');

// Base route is /api/tasks

router.route('/')
    .get(getTasks)    // GET /api/tasks
    .post(createTask); // POST /api/tasks

router.route('/:id')
    .get(getSingleTask)  // GET /api/tasks/:id
    .put(updateTask)    // PUT /api/tasks/:id
    .delete(deleteTask); // DELETE /api/tasks/:id

module.exports = router;