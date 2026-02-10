import React, { useState } from 'react';
import './TaskCard.css';

const TaskCard = ({ task, onAddLog, onDeleteProject, onUpdateProject, onDeleteLog, onEditLog }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [newLog, setNewLog] = useState('');
    const [isAddingLog, setIsAddingLog] = useState(false);

    // Edit Project State
    const [isEditingProject, setIsEditingProject] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);
    const [editDescription, setEditDescription] = useState(task.description);

    // Edit Log State
    const [editingLogId, setEditingLogId] = useState(null);
    const [editLogContent, setEditLogContent] = useState('');

    const handleAddLog = (e) => {
        e.preventDefault();
        if (!newLog.trim()) return;
        onAddLog(task.id, newLog);
        setNewLog('');
        setIsAddingLog(false);
    };

    const handleSaveProject = () => {
        onUpdateProject(task.id, { title: editTitle, description: editDescription });
        setIsEditingProject(false);
    };

    const startEditLog = (log) => {
        setEditingLogId(log.id);
        setEditLogContent(log.content);
    };

    const saveEditLog = (logId) => {
        onEditLog(task.id, logId, editLogContent);
        setEditingLogId(null);
    };

    return (
        <div className={`task-card ${isExpanded ? 'expanded' : ''}`}>
            <div className="task-header-row">
                {isEditingProject ? (
                    <input
                        className="edit-title-input"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        autoFocus
                    />
                ) : (
                    <h3 className="task-title">{task.title}</h3>
                )}

                <div className="card-actions">
                    {!isEditingProject && (
                        <>
                            <button
                                className="icon-btn edit-btn"
                                onClick={(e) => { e.stopPropagation(); setIsEditingProject(true); }}
                                title="Edit Project"
                            >
                                ✎
                            </button>
                            <button
                                className="icon-btn delete-btn"
                                onClick={(e) => { e.stopPropagation(); onDeleteProject(task.id); }}
                                title="Delete Project"
                            >
                                🗑️
                            </button>
                        </>
                    )}
                    <button
                        className="expand-btn"
                        onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
                        title={isExpanded ? "Collapse" : "Expand details"}
                    >
                        {isExpanded ? '−' : '+'}
                    </button>
                </div>
            </div>

            {isEditingProject ? (
                <div className="edit-project-form">
                    <textarea
                        className="edit-desc-input"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        rows="2"
                    />
                    <div className="edit-actions">
                        <button className="btn-small" onClick={() => setIsEditingProject(false)}>Cancel</button>
                        <button className="btn-small btn-primary" onClick={handleSaveProject}>Save</button>
                    </div>
                </div>
            ) : (
                <p className="task-description">{task.description}</p>
            )}

            {isExpanded && (
                <div className="task-logs">
                    <div className="logs-list">
                        {task.logs && task.logs.map((log) => (
                            <div key={log.id} className="log-entry">
                                <div className="log-header">
                                    <span className="log-date">{log.date}</span>
                                    <div className="log-tools">
                                        <button className="icon-btn-small" onClick={() => startEditLog(log)}>✎</button>
                                        <button className="icon-btn-small delete-text" onClick={() => onDeleteLog(task.id, log.id)}>×</button>
                                    </div>
                                </div>

                                {editingLogId === log.id ? (
                                    <div className="edit-log-box">
                                        <textarea
                                            value={editLogContent}
                                            onChange={(e) => setEditLogContent(e.target.value)}
                                            rows="2"
                                        />
                                        <div className="log-actions">
                                            <button className="btn-text" onClick={() => setEditingLogId(null)}>Cancel</button>
                                            <button className="btn-small btn-primary" onClick={() => saveEditLog(log.id)}>Save</button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="log-content">{log.content}</div>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="add-log-section">
                        {isAddingLog ? (
                            <form onSubmit={handleAddLog} className="add-log-form">
                                <textarea
                                    value={newLog}
                                    onChange={(e) => setNewLog(e.target.value)}
                                    placeholder="What's the update?"
                                    autoFocus
                                    rows="3"
                                />
                                <div className="log-actions">
                                    <button type="button" className="btn-text" onClick={() => setIsAddingLog(false)}>Cancel</button>
                                    <button type="submit" className="btn-small btn-primary">Save Update</button>
                                </div>
                            </form>
                        ) : (
                            <button className="btn-add-log" onClick={() => setIsAddingLog(true)}>
                                + Add Update
                            </button>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default TaskCard;
