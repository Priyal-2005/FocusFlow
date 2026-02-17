import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

function Sidebar({ isCollapsed }) {
    const location = useLocation();

    const menuItems = [
        { path: '/dashboard', icon: '📊', label: 'Dashboard' },
        { path: '/analytics', icon: '📈', label: 'Analytics' },
        { path: '/profile', icon: '👤', label: 'Profile' },
    ];

    return (
        <aside className={`dashboard-sidebar ${isCollapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-content">
                <div className="sidebar-section">
                    <h3 className="sidebar-title">Menu</h3>
                    <nav className="sidebar-nav">
                        {menuItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
                            >
                                <span className="sidebar-icon">{item.icon}</span>
                                <span className="sidebar-label">{item.label}</span>
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="sidebar-footer">
                    <div className="sidebar-tip">
                        <div className="tip-icon">💡</div>
                        <div className="tip-content">
                            <p className="tip-title">Pro Tip</p>
                            <p className="tip-text">Use the Pomodoro timer to stay focused!</p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
