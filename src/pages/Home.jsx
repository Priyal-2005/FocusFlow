import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            Master Your Studies with <span className="gradient-text">FocusFlow</span>
                        </h1>
                        <p className="hero-subtitle">
                            The ultimate productivity dashboard for students. Track tasks, manage time with Pomodoro, and analyze your progress—all in one beautiful interface.
                        </p>
                        <div className="hero-actions">
                            <Link to="/dashboard" className="btn btn-primary btn-lg">
                                Get Started →
                            </Link>
                            <Link to="/analytics" className="btn btn-outline btn-lg">
                                View Analytics
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title text-center">Everything You Need to Succeed</h2>
                    <div className="features-grid">
                        <div className="feature-card card">
                            <div className="feature-icon">✅</div>
                            <h3 className="feature-title">Task Manager</h3>
                            <p className="feature-description">
                                Organize your assignments and to-dos with an intuitive task management system. Mark tasks complete and track your progress.
                            </p>
                        </div>

                        <div className="feature-card card">
                            <div className="feature-icon">🍅</div>
                            <h3 className="feature-title">Pomodoro Timer</h3>
                            <p className="feature-description">
                                Stay focused with the proven Pomodoro Technique. 25-minute work sessions followed by short breaks for maximum productivity.
                            </p>
                        </div>

                        <div className="feature-card card">
                            <div className="feature-icon">📊</div>
                            <h3 className="feature-title">Analytics Dashboard</h3>
                            <p className="feature-description">
                                Visualize your productivity with beautiful charts and insights. Track study hours, task completion, and focus sessions.
                            </p>
                        </div>

                        <div className="feature-card card">
                            <div className="feature-icon">🌙</div>
                            <h3 className="feature-title">Dark Mode</h3>
                            <p className="feature-description">
                                Easy on the eyes with a stunning dark mode. Switch themes instantly and your preference is saved automatically.
                            </p>
                        </div>

                        <div className="feature-card card">
                            <div className="feature-icon">💾</div>
                            <h3 className="feature-title">Local Storage</h3>
                            <p className="feature-description">
                                All your data stays on your device. No accounts, no servers—just pure privacy and instant access.
                            </p>
                        </div>

                        <div className="feature-card card">
                            <div className="feature-icon">📱</div>
                            <h3 className="feature-title">Fully Responsive</h3>
                            <p className="feature-description">
                                Works seamlessly on desktop, tablet, and mobile. Study anywhere, anytime with a beautiful interface.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2 className="cta-title">Ready to Boost Your Productivity?</h2>
                        <p className="cta-subtitle">
                            Join thousands of students who are achieving more with FocusFlow
                        </p>
                        <Link to="/dashboard" className="btn btn-primary btn-lg">
                            Start Your Journey →
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
