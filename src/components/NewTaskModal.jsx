import React, { useState } from 'react';
import './NewTaskModal.css';

const NewProjectModal = ({ isOpen, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        initialLog: ''
    });

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newProject = {
            id: Date.now(),
            title: formData.title,
            description: formData.description,
            logs: []
        };

        if (formData.initialLog.trim()) {
            newProject.logs.push({
                id: Date.now() + 1,
                date: new Date().toLocaleDateString(),
                content: formData.initialLog
            });
        }

        onSave(newProject);
        onClose();
        setFormData({
            title: '',
            description: '',
            initialLog: ''
        });
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Create New Project</h2>
                    <button className="close-btn" onClick={onClose}>&times;</button>
                </div>

                <form onSubmit={handleSubmit} className="task-form">
                    <div className="form-group">
                        <label>Project Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Project Name"
                            required
                            autoFocus
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Brief summary of the project..."
                            rows="2"
                        />
                    </div>

                    <div className="form-group">
                        <label>Initial Objective / To Do</label>
                        <textarea
                            name="initialLog"
                            value={formData.initialLog}
                            onChange={handleChange}
                            placeholder="What are the first steps? (Optional)"
                            rows="4"
                        />
                    </div>

                    <div className="modal-actions">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                        <button type="submit" className="btn btn-primary">Create Project</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NewProjectModal;
