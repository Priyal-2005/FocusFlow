import { useState, useEffect } from 'react';
import './Profile.css';

function Profile() {
    const [profile, setProfile] = useState(() => {
        const saved = localStorage.getItem('userProfile');
        return saved ? JSON.parse(saved) : {
            name: '',
            course: '',
            studyGoal: '',
            email: ''
        };
    });

    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState(profile);

    useEffect(() => {
        localStorage.setItem('userProfile', JSON.stringify(profile));
    }, [profile]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setProfile(formData);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setFormData(profile);
        setIsEditing(false);
    };

    return (
        <div className="dashboard-main">
            <div className="dashboard-header">
                <h1 className="page-title">Profile</h1>
                <p className="page-subtitle">Manage your personal information and study goals</p>
            </div>

            <div className="profile-container">
                <div className="card profile-card">
                    <div className="profile-header">
                        <div className="profile-avatar">
                            {profile.name ? profile.name.charAt(0).toUpperCase() : '👤'}
                        </div>
                        <div className="profile-info">
                            <h2 className="profile-name">{profile.name || 'Student'}</h2>
                            <p className="profile-course">{profile.course || 'No course set'}</p>
                        </div>
                    </div>

                    {!isEditing ? (
                        <div className="profile-details">
                            <div className="detail-item">
                                <span className="detail-label">📧 Email</span>
                                <span className="detail-value">{profile.email || 'Not set'}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">📚 Course</span>
                                <span className="detail-value">{profile.course || 'Not set'}</span>
                            </div>
                            <div className="detail-item">
                                <span className="detail-label">🎯 Study Goal</span>
                                <span className="detail-value">{profile.studyGoal || 'Not set'}</span>
                            </div>
                            <button
                                className="btn btn-primary"
                                onClick={() => setIsEditing(true)}
                            >
                                ✏️ Edit Profile
                            </button>
                        </div>
                    ) : (
                        <form className="profile-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-input"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-input"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your.email@example.com"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Course</label>
                                <input
                                    type="text"
                                    name="course"
                                    className="form-input"
                                    value={formData.course}
                                    onChange={handleChange}
                                    placeholder="e.g., Computer Science"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">Study Goal</label>
                                <textarea
                                    name="studyGoal"
                                    className="form-textarea"
                                    value={formData.studyGoal}
                                    onChange={handleChange}
                                    placeholder="What are your study goals?"
                                    rows="3"
                                />
                            </div>

                            <div className="form-actions">
                                <button type="submit" className="btn btn-primary">
                                    💾 Save Changes
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-outline"
                                    onClick={handleCancel}
                                >
                                    ✕ Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </div>

                {/* Stats Card */}
                <div className="card stats-summary-card">
                    <h3 className="card-title">Your Statistics</h3>
                    <div className="stats-summary">
                        <div className="summary-item">
                            <div className="summary-icon">📊</div>
                            <div className="summary-content">
                                <p className="summary-label">Total Tasks</p>
                                <p className="summary-value">
                                    {JSON.parse(localStorage.getItem('tasks') || '[]').length}
                                </p>
                            </div>
                        </div>
                        <div className="summary-item">
                            <div className="summary-icon">✅</div>
                            <div className="summary-content">
                                <p className="summary-label">Completed</p>
                                <p className="summary-value">
                                    {JSON.parse(localStorage.getItem('tasks') || '[]').filter(t => t.completed).length}
                                </p>
                            </div>
                        </div>
                        <div className="summary-item">
                            <div className="summary-icon">🍅</div>
                            <div className="summary-content">
                                <p className="summary-label">Focus Sessions</p>
                                <p className="summary-value">
                                    {localStorage.getItem('focusSessions') || '0'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;
