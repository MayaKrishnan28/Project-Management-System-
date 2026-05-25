import React, { useState, useEffect } from 'react';

interface Task {
    id: string;
    title: string;
    description: string;
    priority: 'low' | 'medium' | 'high';
    status: 'todo' | 'inprogress' | 'completed';
    dueDate: string;
    assignee: string;
}

interface DashboardPageProps {
    user: string;
}

const INITIAL_TASKS: Task[] = [
    {
        id: 'task-1',
        title: 'Design ApexFlow System Architecture',
        description: 'Design the core database models, REST APIs, and auth flow diagrams.',
        priority: 'high',
        status: 'completed',
        dueDate: 'May 25, 2026',
        assignee: 'Alice'
    },
    {
        id: 'task-2',
        title: 'Implement Interactive Kanban Board UI',
        description: 'Build premium responsive cards, filters, and drag-and-drop operations.',
        priority: 'high',
        status: 'inprogress',
        dueDate: 'May 28, 2026',
        assignee: 'Maya'
    },
    {
        id: 'task-3',
        title: 'Setup Environment Config & Shims',
        description: 'Configure compiler options, routing, package.json dependencies, and PowerShell runners.',
        priority: 'medium',
        status: 'completed',
        dueDate: 'May 22, 2026',
        assignee: 'Bob'
    },
    {
        id: 'task-4',
        title: 'Integrate State Managers & LocalStorage',
        description: 'Provide persistent login states, real-time board mutations, and user profiles.',
        priority: 'low',
        status: 'todo',
        dueDate: 'Jun 02, 2026',
        assignee: 'Sam'
    },
    {
        id: 'task-5',
        title: 'Write QA Test Suites & Unit Tests',
        description: 'Validate authentication flows, route redirections, and button event actions.',
        priority: 'medium',
        status: 'todo',
        dueDate: 'Jun 05, 2026',
        assignee: 'Charlie'
    }
];

const DashboardPage: React.FC<DashboardPageProps> = ({ user }) => {
    const [tasks, setTasks] = useState<Task[]>(() => {
        const saved = localStorage.getItem('apexflow_tasks');
        return saved ? JSON.parse(saved) : INITIAL_TASKS;
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTitle, setNewTitle] = useState('');
    const [newDesc, setNewDesc] = useState('');
    const [newPriority, setNewPriority] = useState<'low' | 'medium' | 'high'>('medium');
    const [newAssignee, setNewAssignee] = useState('');

    useEffect(() => {
        localStorage.setItem('apexflow_tasks', JSON.stringify(tasks));
    }, [tasks]);

    const handleCreateTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTitle.trim()) return;

        const newTask: Task = {
            id: `task-${Date.now()}`,
            title: newTitle,
            description: newDesc,
            priority: newPriority,
            status: 'todo',
            dueDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
            assignee: newAssignee || 'Unassigned'
        };

        setTasks([...tasks, newTask]);
        setIsModalOpen(false);
        setNewTitle('');
        setNewDesc('');
        setNewPriority('medium');
        setNewAssignee('');
    };

    const moveTaskStatus = (id: string, nextStatus: 'todo' | 'inprogress' | 'completed') => {
        setTasks(prevTasks =>
            prevTasks.map(t => (t.id === id ? { ...t, status: nextStatus } : t))
        );
    };

    const handleDeleteTask = (id: string) => {
        setTasks(prevTasks => prevTasks.filter(t => t.id !== id));
    };

    // Calculate metrics
    const totalCount = tasks.length;
    const todoCount = tasks.filter(t => t.status === 'todo').length;
    const inProgressCount = tasks.filter(t => t.status === 'inprogress').length;
    const completedCount = tasks.filter(t => t.status === 'completed').length;
    const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    return (
        <div className="dashboard-container">
            {/* Sidebar */}
            <aside className="dashboard-sidebar">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                        Workspace
                    </div>
                    <ul className="sidebar-menu">
                        <li className="sidebar-item active">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="7" height="9" rx="1"></rect>
                                <rect x="14" y="3" width="7" height="5" rx="1"></rect>
                                <rect x="14" y="12" width="7" height="9" rx="1"></rect>
                                <rect x="3" y="16" width="7" height="5" rx="1"></rect>
                            </svg>
                            Kanban Board
                        </li>
                        <li className="sidebar-item">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="20" x2="18" y2="10"></line>
                                <line x1="12" y1="20" x2="12" y2="4"></line>
                                <line x1="6" y1="20" x2="6" y2="14"></line>
                            </svg>
                            Analytics
                        </li>
                        <li className="sidebar-item">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                <circle cx="9" cy="7" r="4"></circle>
                            </svg>
                            Team Members
                        </li>
                        <li className="sidebar-item">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="3"></circle>
                                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.6 1.5z"></path>
                            </svg>
                            Settings
                        </li>
                    </ul>
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textAlign: 'center' }}>
                    ApexFlow Professional
                </div>
            </aside>

            {/* Dashboard Content */}
            <main className="dashboard-content">
                <header className="dashboard-header">
                    <div>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Board Workspace</h1>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
                            Welcome back, <span className="gradient-text" style={{ fontWeight: 700 }}>{user}</span>! Coordinate your team and execute your deliverables.
                        </p>
                    </div>
                    <button onClick={() => setIsModalOpen(true)} className="btn btn-primary" id="btn-create-task">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                        </svg>
                        Create Task
                    </button>
                </header>

                {/* Metrics Stats Grid */}
                <section className="dashboard-stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8' }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                        </div>
                        <div className="stat-details">
                            <span className="stat-value">{todoCount}</span>
                            <span className="stat-label">To Do Tasks</span>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: 'rgba(6, 182, 212, 0.1)', color: '#22d3ee' }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                <polyline points="22 4 12 14.01 9 11.01"></polyline>
                            </svg>
                        </div>
                        <div className="stat-details">
                            <span className="stat-value">{inProgressCount}</span>
                            <span className="stat-label">In Progress</span>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#34d399' }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                <polyline points="22 4 12 14.01 9 11.01"></polyline>
                            </svg>
                        </div>
                        <div className="stat-details">
                            <span className="stat-value">{completedCount}</span>
                            <span className="stat-label">Completed</span>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon-wrapper" style={{ background: 'rgba(168, 85, 247, 0.1)', color: '#c084fc' }}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                        </div>
                        <div className="stat-details">
                            <span className="stat-value">{completionRate}%</span>
                            <span className="stat-label">Velocity</span>
                        </div>
                    </div>
                </section>

                {/* Kanban Board Columns */}
                <section className="board-columns">
                    {/* TO DO Column */}
                    <div className="board-column" id="column-todo">
                        <div className="column-header">
                            <h3 className="column-title" style={{ color: 'var(--text-secondary)' }}>
                                <span style={{ width: '8px', height: '8px', background: 'var(--text-muted)', borderRadius: '50%' }}></span>
                                To Do
                            </h3>
                            <span className="column-count">{todoCount}</span>
                        </div>

                        {tasks.filter(t => t.status === 'todo').map(task => (
                            <div key={task.id} className="task-card" id={`card-${task.id}`}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span className={`task-priority priority-${task.priority}`}>{task.priority}</span>
                                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                                        <button onClick={() => moveTaskStatus(task.id, 'inprogress')} className="btn btn-secondary btn-small" style={{ padding: '0.2rem 0.4rem', fontSize: '0.7rem' }} title="Move to In Progress">
                                            →
                                        </button>
                                        <button onClick={() => handleDeleteTask(task.id)} className="btn btn-danger btn-small" style={{ padding: '0.2rem 0.4rem', fontSize: '0.7rem' }} title="Delete">
                                            ×
                                        </button>
                                    </div>
                                </div>
                                <h4 className="task-title">{task.title}</h4>
                                <p className="task-desc">{task.description}</p>
                                <div className="task-meta">
                                    <span className="task-date">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                            <line x1="16" y1="2" x2="16" y2="6"></line>
                                            <line x1="8" y1="2" x2="8" y2="6"></line>
                                            <line x1="3" y1="10" x2="21" y2="10"></line>
                                        </svg>
                                        {task.dueDate}
                                    </span>
                                    <div className="task-assignee" title={`Assignee: ${task.assignee}`}>
                                        {task.assignee.substring(0, 2).toUpperCase()}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* IN PROGRESS Column */}
                    <div className="board-column" id="column-inprogress">
                        <div className="column-header">
                            <h3 className="column-title" style={{ color: '#22d3ee' }}>
                                <span style={{ width: '8px', height: '8px', background: '#06b6d4', borderRadius: '50%' }}></span>
                                In Progress
                            </h3>
                            <span className="column-count">{inProgressCount}</span>
                        </div>

                        {tasks.filter(t => t.status === 'inprogress').map(task => (
                            <div key={task.id} className="task-card" id={`card-${task.id}`}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span className={`task-priority priority-${task.priority}`}>{task.priority}</span>
                                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                                        <button onClick={() => moveTaskStatus(task.id, 'todo')} className="btn btn-secondary btn-small" style={{ padding: '0.2rem 0.4rem', fontSize: '0.7rem' }} title="Move to To Do">
                                            ←
                                        </button>
                                        <button onClick={() => moveTaskStatus(task.id, 'completed')} className="btn btn-secondary btn-small" style={{ padding: '0.2rem 0.4rem', fontSize: '0.7rem' }} title="Move to Completed">
                                            →
                                        </button>
                                        <button onClick={() => handleDeleteTask(task.id)} className="btn btn-danger btn-small" style={{ padding: '0.2rem 0.4rem', fontSize: '0.7rem' }} title="Delete">
                                            ×
                                        </button>
                                    </div>
                                </div>
                                <h4 className="task-title">{task.title}</h4>
                                <p className="task-desc">{task.description}</p>
                                <div className="task-meta">
                                    <span className="task-date">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                            <line x1="16" y1="2" x2="16" y2="6"></line>
                                            <line x1="8" y1="2" x2="8" y2="6"></line>
                                            <line x1="3" y1="10" x2="21" y2="10"></line>
                                        </svg>
                                        {task.dueDate}
                                    </span>
                                    <div className="task-assignee" title={`Assignee: ${task.assignee}`}>
                                        {task.assignee.substring(0, 2).toUpperCase()}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* COMPLETED Column */}
                    <div className="board-column" id="column-completed">
                        <div className="column-header">
                            <h3 className="column-title" style={{ color: '#34d399' }}>
                                <span style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }}></span>
                                Completed
                            </h3>
                            <span className="column-count">{completedCount}</span>
                        </div>

                        {tasks.filter(t => t.status === 'completed').map(task => (
                            <div key={task.id} className="task-card" id={`card-${task.id}`}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span className={`task-priority priority-${task.priority}`}>{task.priority}</span>
                                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                                        <button onClick={() => moveTaskStatus(task.id, 'inprogress')} className="btn btn-secondary btn-small" style={{ padding: '0.2rem 0.4rem', fontSize: '0.7rem' }} title="Move to In Progress">
                                            ←
                                        </button>
                                        <button onClick={() => handleDeleteTask(task.id)} className="btn btn-danger btn-small" style={{ padding: '0.2rem 0.4rem', fontSize: '0.7rem' }} title="Delete">
                                            ×
                                        </button>
                                    </div>
                                </div>
                                <h4 className="task-title" style={{ textDecoration: 'line-through', opacity: 0.6 }}>{task.title}</h4>
                                <p className="task-desc" style={{ opacity: 0.6 }}>{task.description}</p>
                                <div className="task-meta">
                                    <span className="task-date">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                            <line x1="16" y1="2" x2="16" y2="6"></line>
                                            <line x1="8" y1="2" x2="8" y2="6"></line>
                                            <line x1="3" y1="10" x2="21" y2="10"></line>
                                        </svg>
                                        {task.dueDate}
                                    </span>
                                    <div className="task-assignee" title={`Assignee: ${task.assignee}`}>
                                        {task.assignee.substring(0, 2).toUpperCase()}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            {/* Task Creation Modal */}
            {isModalOpen && (
                <div className="modal-overlay" id="task-modal">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Create New Work Item</h3>
                            <span onClick={() => setIsModalOpen(false)} className="close-btn" id="modal-close">
                                &times;
                            </span>
                        </div>

                        <form onSubmit={handleCreateTask} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div className="form-group">
                                <label className="form-label" htmlFor="task-title-input">
                                    Task Title
                                </label>
                                <input
                                    className="form-input form-input-no-icon"
                                    type="text"
                                    id="task-title-input"
                                    placeholder="Implement routing middleware..."
                                    value={newTitle}
                                    onChange={(e) => setNewTitle(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label" htmlFor="task-desc-input">
                                    Description
                                </label>
                                <textarea
                                    className="form-input form-input-no-icon"
                                    id="task-desc-input"
                                    placeholder="Detail instructions for execution..."
                                    value={newDesc}
                                    onChange={(e) => setNewDesc(e.target.value)}
                                    style={{ minHeight: '80px', resize: 'vertical' }}
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label" htmlFor="task-priority-input">
                                    Priority
                                </label>
                                <select
                                    className="form-input form-input-no-icon"
                                    id="task-priority-input"
                                    value={newPriority}
                                    onChange={(e) => setNewPriority(e.target.value as any)}
                                    style={{ background: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label" htmlFor="task-assignee-input">
                                    Assignee Name
                                </label>
                                <input
                                    className="form-input form-input-no-icon"
                                    type="text"
                                    id="task-assignee-input"
                                    placeholder="Teammate's name"
                                    value={newAssignee}
                                    onChange={(e) => setNewAssignee(e.target.value)}
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                                <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary" id="modal-cancel">
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary" id="modal-submit">
                                    Create Task
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DashboardPage;
