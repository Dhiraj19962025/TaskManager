// frontend/src/services/taskService.js

import axios from 'axios';

// Set the base URL for the backend API
const API_URL = 'http://localhost:5000/api/tasks'; 

// 1. GET All Tasks
const getTasks = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// 2. POST Create Task
const createTask = async (taskData) => {
    const response = await axios.post(API_URL, taskData);
    return response.data;
};

// 3. PUT Update Task
const updateTask = async (id, taskData) => {
    const response = await axios.put(`${API_URL}/${id}`, taskData);
    return response.data;
};

// 4. DELETE Task
const deleteTask = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

const taskService = {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
};

export default taskService;