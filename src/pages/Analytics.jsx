import { useState, useEffect } from 'react';
import './Analytics.css';

function Analytics() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem('tasks');
        return saved ? JSON.parse(saved) : [];
    });

    const focusSessions = parseInt(localStorage.getItem('focusSessions') || '0');
    const completedTasks = tasks.filter(t => t.completed).length;
    const totalTasks = tasks.length;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    // Calculate study hours (25 min per session)
    const studyHours = (focusSessions * 25 / 60).toFixed(1);

    // Mock weekly data for visualization
    const weeklyData = [
        { day: 'Mon', hours: 2.5, tasks: 5 },
        { day: 'Tue', hours: 3.0, tasks: 7 },
        { day: 'Wed', hours: 1.5, tasks: 3 },
        { day: 'Thu', hours: 4.0, tasks: 8 },
        { day: 'Fri', hours: 2.0, tasks: 4 },
        { day: 'Sat', hours: 3.5, tasks: 6 },
        { day: 'Sun', hours: 1.0, tasks: 2 },
    ];

    const maxHours = Math.max(...weeklyData.map(d => d.hours), 4);

    return (
        <div className="dashboard-main">
            <div className="dashboard-header">
                <h1 className="page-title">Analytics</h1>
                <p className="page-subtitle">Track your productivity and progress</p>
            </div>

            {/* Overview Stats */}
            <div className="stats-grid">
                <div className="card stat-card">
                    <div className="stat-value">{studyHours}h</div>
                    <div className="stat-label">Total Study Hours</div>
                </div>
                <div className="card stat-card secondary">
                    <div className="stat-value">{completionRate}%</div>
                    <div className="stat-label">Completion Rate</div>
                </div>
                <div className="card stat-card accent">
                    <div className="stat-value">{focusSessions}</div>
                    <div className="stat-label">Focus Sessions</div>
                </div>
            </div>

            {/* Progress Sections */}
            <div className="analytics-grid">
                {/* Task Completion */}
                <div className="card analytics-card">
                    <h3 className="card-title">Task Completion</h3>
                    <div className="progress-section">
                        <div className="progress-item">
                            <div className="progress-header">
                                <span className="progress-label">Completed Tasks</span>
                                <span className="progress-value">{completedTasks}/{totalTasks}</span>
                            </div>
                            <div className="progress-bar">
                                <div
                                    className="progress-bar-fill"
                                    style={{ width: `${completionRate}%` }}
                                ></div>
                            </div>
                        </div>

                        <div className="progress-item">
                            <div className="progress-header">
                                <span className="progress-label">Pending Tasks</span>
                                <span className="progress-value">{totalTasks - completedTasks}</span>
                            </div>
                            <div className="progress-bar">
                                <div
                                    className="progress-bar-fill"
                                    style={{
                                        width: `${100 - completionRate}%`,
                                        background: 'linear-gradient(90deg, var(--accent) 0%, #E11D48 100%)'
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Weekly Study Hours Chart */}
                <div className="card analytics-card">
                    <h3 className="card-title">Weekly Study Hours</h3>
                    <div className="chart-container">
                        <div className="bar-chart">
                            {weeklyData.map((data, index) => (
                                <div key={index} className="bar-item">
                                    <div className="bar-wrapper">
                                        <div
                                            className="bar"
                                            style={{ height: `${(data.hours / maxHours) * 100}%` }}
                                        >
                                            <span className="bar-value">{data.hours}h</span>
                                        </div>
                                    </div>
                                    <span className="bar-label">{data.day}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Productivity Insights */}
                <div className="card analytics-card">
                    <h3 className="card-title">Productivity Insights</h3>
                    <div className="insights-list">
                        <div className="insight-item">
                            <div className="insight-icon">🔥</div>
                            <div className="insight-content">
                                <p className="insight-title">Current Streak</p>
                                <p className="insight-value">5 days</p>
                            </div>
                        </div>
                        <div className="insight-item">
                            <div className="insight-icon">⭐</div>
                            <div className="insight-content">
                                <p className="insight-title">Best Day</p>
                                <p className="insight-value">Thursday (4.0h)</p>
                            </div>
                        </div>
                        <div className="insight-item">
                            <div className="insight-icon">📈</div>
                            <div className="insight-content">
                                <p className="insight-title">Average Daily</p>
                                <p className="insight-value">2.5 hours</p>
                            </div>
                        </div>
                        <div className="insight-item">
                            <div className="insight-icon">🎯</div>
                            <div className="insight-content">
                                <p className="insight-title">Weekly Goal</p>
                                <p className="insight-value">18/20 hours</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Focus Distribution */}
                <div className="card analytics-card">
                    <h3 className="card-title">Focus Distribution</h3>
                    <div className="distribution-chart">
                        <div className="distribution-item">
                            <div className="distribution-bar">
                                <div
                                    className="distribution-fill primary"
                                    style={{ width: '75%' }}
                                ></div>
                            </div>
                            <div className="distribution-label">
                                <span>Deep Work</span>
                                <span className="badge badge-primary">75%</span>
                            </div>
                        </div>
                        <div className="distribution-item">
                            <div className="distribution-bar">
                                <div
                                    className="distribution-fill secondary"
                                    style={{ width: '15%' }}
                                ></div>
                            </div>
                            <div className="distribution-label">
                                <span>Breaks</span>
                                <span className="badge badge-success">15%</span>
                            </div>
                        </div>
                        <div className="distribution-item">
                            <div className="distribution-bar">
                                <div
                                    className="distribution-fill accent"
                                    style={{ width: '10%' }}
                                ></div>
                            </div>
                            <div className="distribution-label">
                                <span>Distractions</span>
                                <span className="badge badge-warning">10%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Analytics;
