// frontend/src/components/TaskForm.jsx

import React, { useState, useEffect } from 'react';

const TaskForm = ({ currentTask, onSave, onCancel }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('Pending');
    const [error, setError] = useState('');

    useEffect(() => {
        // Populate form if a task is being edited
        if (currentTask) {
            setTitle(currentTask.title || '');
            setDescription(currentTask.description || '');
            setStatus(currentTask.status || 'Pending');
        } else {
            // Reset for new task
            setTitle('');
            setDescription('');
            setStatus('Pending');
        }
        setError('');
    }, [currentTask]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!title.trim()) {
            setError('Task title cannot be empty.');
            return;
        }

        const taskData = { title, description, status };
        onSave(taskData, currentTask ? currentTask._id : null);
        
        // Clear form after submission if it's a new task
        if (!currentTask) {
             setTitle('');
             setDescription('');
             setStatus('Pending');
        }
    };

    return (
        <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '5px', marginBottom: '20px' }}>
            <h3>{currentTask ? 'Edit Task' : 'Add New Task'}</h3>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Title*:</label>
                    <input 
                        type="text" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)} 
                        placeholder="Task Title"
                        style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
                    />
                </div>
                <div>
                    <label>Description:</label>
                    <textarea 
                        value={description} 
                        onChange={(e) => setDescription(e.target.value)} 
                        placeholder="Task Description"
                        rows="3"
                        style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
                    ></textarea>
                </div>
                <div>
                    <label>Status:</label>
                    <select 
                        value={status} 
                        onChange={(e) => setStatus(e.target.value)}
                        style={{ padding: '8px', marginBottom: '20px' }}
                    >
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>
                <button type="submit" style={{ padding: '10px 15px', marginRight: '10px', cursor: 'pointer' }}>
                    {currentTask ? 'Update Task' : 'Create Task'}
                </button>
                {currentTask && (
                    <button type="button" onClick={onCancel} style={{ padding: '10px 15px', cursor: 'pointer', backgroundColor: '#f4f4f4' }}>
                        Cancel Edit
                    </button>
                )}
            </form>
        </div>
    );
};

export default TaskForm;