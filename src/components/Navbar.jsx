import { Link } from 'react-router-dom';
import { useState } from 'react';
import './Navbar.css';

function Navbar({ onToggleSidebar, showSidebarToggle = false }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setMobileMenuOpen(!mobileMenuOpen);
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand">
                    {showSidebarToggle && (
                        <button
                            className="sidebar-toggle-btn"
                            onClick={onToggleSidebar}
                            aria-label="Toggle sidebar"
                        >
                            <span className="hamburger-icon">☰</span>
                        </button>
                    )}
                    <Link to="/" className="brand-logo">
                        <span className="logo-icon">📚</span>
                        <span className="logo-text">FocusFlow</span>
                    </Link>
                </div>

                <button
                    className="mobile-menu-toggle"
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                >
                    <span className="hamburger-icon">{mobileMenuOpen ? '✕' : '☰'}</span>
                </button>

                <div className={`navbar-menu ${mobileMenuOpen ? 'active' : ''}`}>
                    <Link to="/" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                        Home
                    </Link>
                    <Link to="/dashboard" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                        Dashboard
                    </Link>
                    <Link to="/analytics" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                        Analytics
                    </Link>
                    <Link to="/profile" className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                        Profile
                    </Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
