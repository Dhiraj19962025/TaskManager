// frontend/src/pages/TaskListPage.jsx

import React, { useState, useEffect } from 'react';
import TaskForm from '../components/TaskForm';
import taskService from '../services/taskService';

const TaskListPage = () => {
    const [tasks, setTasks] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [apiError, setApiError] = useState(null);
    const [editingTask, setEditingTask] = useState(null); // Task object being edited

    // --- Data Fetching ---
    const fetchTasks = async () => {
        setIsLoading(true);
        setApiError(null);
        try {
            const data = await taskService.getTasks();
            setTasks(data);
        } catch (error) {
            console.error('Fetch error:', error);
            setApiError('Failed to load tasks. Check if the backend server is running.');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // --- CRUD Operations ---
    const handleSave = async (taskData, id) => {
        setApiError(null);
        try {
            if (id) {
                // UPDATE operation
                await taskService.updateTask(id, taskData);
                setEditingTask(null); // Exit edit mode
            } else {
                // CREATE operation
                await taskService.createTask(taskData);
            }
            await fetchTasks(); // Refresh list
        } catch (error) {
            const message = error.response?.data?.message || 'An API error occurred.';
            setApiError(`Operation failed: ${message}`);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            setApiError(null);
            try {
                await taskService.deleteTask(id);
                await fetchTasks(); // Refresh list
            } catch (error) {
                setApiError('Failed to delete task.');
            }
        }
    };

    // --- UI Helpers ---
    const startEdit = (task) => {
        setEditingTask(task);
        // Scroll to the form
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    
    const cancelEdit = () => {
        setEditingTask(null);
    };

    // --- Render ---
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h1>Basic Task Manager 📝</h1>

            <TaskForm 
                currentTask={editingTask} 
                onSave={handleSave}
                onCancel={cancelEdit} 
            />

            <h2>Task List</h2>
            
            {apiError && <p style={{ color: 'red', border: '1px solid red', padding: '10px' }}>⚠️ {apiError}</p>}
            
            {isLoading ? (
                <p>Loading tasks...</p>
            ) : tasks.length === 0 ? (
                <p>No tasks yet. Add one above!</p>
            ) : (
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {tasks.map(task => (
                        <li key={task._id} style={{ 
                            border: '1px solid #ddd', 
                            padding: '15px', 
                            marginBottom: '10px', 
                            borderRadius: '5px',
                            backgroundColor: task.status === 'Completed' ? '#e6ffe6' : '#fff'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div>
                                    <h3 style={{ margin: '0 0 5px 0' }}>{task.title}</h3>
                                    <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: '#666' }}>
                                        {task.description || 'No description.'}
                                    </p>
                                    <span style={{ 
                                        fontWeight: 'bold', 
                                        color: task.status === 'Completed' ? 'green' : 'orange' 
                                    }}>
                                        Status: {task.status}
                                    </span>
                                </div>
                                <div>
                                    <button 
                                        onClick={() => startEdit(task)} 
                                        style={{ marginRight: '10px', padding: '8px 12px', cursor: 'pointer' }}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        onClick={() => handleDelete(task._id)} 
                                        style={{ padding: '8px 12px', backgroundColor: '#f44336', color: 'white', border: 'none', cursor: 'pointer' }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                            <small style={{ display: 'block', marginTop: '10px', color: '#999' }}>
                                Created: {new Date(task.createdAt).toLocaleDateString()}
                            </small>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default TaskListPage;