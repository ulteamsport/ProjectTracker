import React, { useState, useEffect } from 'react';
import TaskCard from './TaskCard';
import NewProjectModal from './NewTaskModal';
import './KanbanBoard.css';

const initialProjects = [
    {
        id: 1,
        title: 'Website Redesign',
        description: 'Overhaul the corporate website with new branding.',
        logs: [
            { id: 101, date: '10/20/2023', content: 'Initial kick-off meeting held. Requirements gathered.' },
            { id: 102, date: '10/22/2023', content: 'Wireframes for homepage approved.' }
        ]
    },
    {
        id: 2,
        title: 'Mobile App MVP',
        description: 'Develop the first version of the mobile app.',
        logs: [
            { id: 201, date: '10/24/2023', content: 'Project setup and technology stack selection.' }
        ]
    }
];

const KanbanBoard = () => {
    const [projects, setProjects] = useState(() => {
        const saved = localStorage.getItem('project_tracker_projects');
        return saved ? JSON.parse(saved) : initialProjects;
    });

    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('project_tracker_projects', JSON.stringify(projects));
    }, [projects]);

    // Helper to get today's updates
    const getTodayUpdates = () => {
        const today = new Date().toLocaleDateString();
        const updates = [];
        projects.forEach(project => {
            if (project.logs) {
                project.logs.forEach(log => {
                    if (log.date === today) {
                        updates.push({
                            id: log.id,
                            projectId: project.id,
                            projectTitle: project.title,
                            content: log.content,
                            date: log.date
                        });
                    }
                });
            }
        });
        return updates;
    };

    const todayUpdates = getTodayUpdates();

    const handleAddProject = (newProject) => {
        setProjects([...projects, newProject]);
    };

    const handleAddLog = (projectId, logContent) => {
        setProjects(projects.map(project => {
            if (project.id === projectId) {
                const newLog = {
                    id: Date.now(),
                    date: new Date().toLocaleDateString(),
                    content: logContent
                };
                return { ...project, logs: [...(project.logs || []), newLog] };
            }
            return project;
        }));
    };

    const handleDeleteProject = (projectId) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            setProjects(projects.filter(p => p.id !== projectId));
        }
    };

    const handleUpdateProject = (projectId, updatedData) => {
        setProjects(projects.map(p => p.id === projectId ? { ...p, ...updatedData } : p));
    };

    const handleDeleteLog = (projectId, logId) => {
        if (window.confirm('Delete this log entry?')) {
            setProjects(projects.map(p => {
                if (p.id === projectId) {
                    return { ...p, logs: p.logs.filter(l => l.id !== logId) };
                }
                return p;
            }));
        }
    };

    const handleEditLog = (projectId, logId, newContent) => {
        setProjects(projects.map(p => {
            if (p.id === projectId) {
                return {
                    ...p,
                    logs: p.logs.map(l => l.id === logId ? { ...l, content: newContent } : l)
                };
            }
            return p;
        }));
    };

    return (
        <div className="kanban-board">
            <header className="board-header">
                <h2>My Projects</h2>
                <div className="board-actions">
                    <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>+ New Project</button>
                </div>
            </header>

            {/* Daily Updates Section */}
            <section className="daily-updates-section">
                <h3 className="section-title">Updates du jour</h3>
                {todayUpdates.length > 0 ? (
                    <div className="updates-list">
                        {todayUpdates.map(update => (
                            <div key={update.id} className="update-card">
                                <span className="update-project-title">{update.projectTitle}</span>
                                <p className="update-content">{update.content}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="no-updates">
                        <p>Aucune mise à jour aujourd'hui.</p>
                    </div>
                )}
            </section>

            <div className="project-grid">
                {projects.map(project => (
                    <TaskCard
                        key={project.id}
                        task={project}
                        onAddLog={handleAddLog}
                        onDeleteProject={handleDeleteProject}
                        onUpdateProject={handleUpdateProject}
                        onDeleteLog={handleDeleteLog}
                        onEditLog={handleEditLog}
                    />
                ))}
            </div>

            <NewProjectModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleAddProject}
            />
        </div>
    );
};

export default KanbanBoard;
