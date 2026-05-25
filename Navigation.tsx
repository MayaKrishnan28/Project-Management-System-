import React from 'react';
import { Link, useLocation, useHistory } from 'react-router-dom';

interface NavigationProps {
    user: string | null;
    onSignOut: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ user, onSignOut }) => {
    const location = useLocation();
    const history = useHistory();

    const handleSignOutClick = () => {
        onSignOut();
        history.push('/');
    };

    return (
        <nav className="navbar" id="app-navbar">
            <Link to="/" className="nav-brand">
                <div className="nav-brand-logo">A</div>
                <span>ApexFlow</span>
            </Link>

            <ul className="nav-links">
                <li>
                    <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
                        Home
                    </Link>
                </li>
                {user && (
                    <li>
                        <Link to="/dashboard" className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}>
                            Dashboard
                        </Link>
                    </li>
                )}
            </ul>

            <div className="nav-actions">
                {user ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div className="task-assignee" style={{ width: '2rem', height: '2rem', fontSize: '0.85rem' }}>
                                {user.substring(0, 2).toUpperCase()}
                            </div>
                            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                                {user}
                            </span>
                        </div>
                        <button onClick={handleSignOutClick} className="btn btn-danger btn-small" id="nav-btn-signout">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                <polyline points="16 17 21 12 16 7"></polyline>
                                <line x1="21" y1="12" x2="9" y2="12"></line>
                            </svg>
                            Sign Out
                        </button>
                    </div>
                ) : (
                    <>
                        <Link to="/signin" className={`btn btn-secondary btn-small ${location.pathname === '/signin' ? 'active' : ''}`} id="nav-btn-signin">
                            Sign In
                        </Link>
                        <Link to="/signup" className="btn btn-primary btn-small" id="nav-btn-signup">
                            Sign Up
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navigation;