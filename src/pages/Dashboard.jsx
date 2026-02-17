import { useState, useEffect } from 'react';
import TaskCard from '../components/TaskCard';
import Timer from '../components/Timer';
import './Dashboard.css';

function Dashboard() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : [];
    });

    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDescription, setNewTaskDescription] = useState('');

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        const newTask = {
            id: Date.now(),
            title: newTaskTitle,
            description: newTaskDescription,
            completed: false,
            createdAt: new Date().toISOString()
        };

        setTasks([newTask, ...tasks]);
        setNewTaskTitle('');
        setNewTaskDescription('');
    };

    const toggleTaskComplete = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    const completedCount = tasks.filter(t => t.completed).length;
    const totalCount = tasks.length;
    const focusSessions = parseInt(localStorage.getItem('focusSessions') || '0');

    return (
        <div className="dashboard-main">
            <div className="dashboard-header">
                <h1 className="page-title">Dashboard</h1>
                <p className="page-subtitle">Manage your tasks and track your focus sessions</p>
            </div>

            {/* Stats Cards */}
            <div className="stats-grid">
                <div className="card stat-card">
                    <div className="stat-value">{completedCount}</div>
                    <div className="stat-label">Tasks Completed</div>
                </div>
                <div className="card stat-card secondary">
                    <div className="stat-value">{totalCount}</div>
                    <div className="stat-label">Total Tasks</div>
                </div>
                <div className="card stat-card accent">
                    <div className="stat-value">{focusSessions}</div>
                    <div className="stat-label">Focus Sessions</div>
                </div>
            </div>

            {/* Main Content Grid */}
            <div className="dashboard-grid">
                {/* Task Manager Section */}
                <div className="dashboard-section">
                    <div className="section-header">
                        <h2 className="section-title">Task Manager</h2>
                    </div>

                    {/* Add Task Form */}
                    <form className="add-task-form card" onSubmit={addTask}>
                        <div className="form-group">
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Task title..."
                                value={newTaskTitle}
                                onChange={(e) => setNewTaskTitle(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <input
                                type="text"
                                className="form-input"
                                placeholder="Description (optional)..."
                                value={newTaskDescription}
                                onChange={(e) => setNewTaskDescription(e.target.value)}
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">
                            ➕ Add Task
                        </button>
                    </form>

                    {/* Tasks List */}
                    <div className="tasks-list">
                        {tasks.length === 0 ? (
                            <div className="empty-state">
                                <div className="empty-state-icon">📝</div>
                                <p className="empty-state-text">No tasks yet</p>
                                <p className="text-secondary">Add your first task to get started!</p>
                            </div>
                        ) : (
                            tasks.map(task => (
                                <TaskCard
                                    key={task.id}
                                    task={task}
                                    onToggleComplete={toggleTaskComplete}
                                    onDelete={deleteTask}
                                />
                            ))
                        )}
                    </div>
                </div>

                {/* Timer Section */}
                <div className="dashboard-section">
                    <div className="section-header">
                        <h2 className="section-title">Focus Timer</h2>
                    </div>
                    <Timer />
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
