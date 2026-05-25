import React from 'react';
import { Link } from 'react-router-dom';

const WelcomePage: React.FC = () => {
    return (
        <div className="page-container container-wide" style={{ justifyContent: 'flex-start', padding: '4rem 1rem' }}>
            <div className="hero-section">
                <div className="hero-badge">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                        <polyline points="2 17 12 22 22 17"></polyline>
                        <polyline points="2 12 12 17 22 12"></polyline>
                    </svg>
                    v1.0.0 Release Preview
                </div>
                <h1 className="hero-title">
                    Streamline Your Workflows With <span className="gradient-text">ApexFlow</span>
                </h1>
                <p className="hero-subtitle">
                    The ultra-modern project management platform designed for ambitious teams. Organize tasks, track project milestones, and collaborate seamlessly in one beautiful interface.
                </p>
                <div className="hero-cta">
                    <Link to="/signup" className="btn btn-primary pulse-glow" id="welcome-cta-signup">
                        Get Started Free
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </Link>
                    <Link to="/signin" className="btn btn-secondary" id="welcome-cta-signin">
                        Explore Features
                    </Link>
                </div>
            </div>

            <div className="features-grid">
                <div className="feature-card">
                    <div className="feature-icon">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="9" y1="3" x2="9" y2="21"></line>
                            <line x1="15" y1="3" x2="15" y2="21"></line>
                            <line x1="3" y1="9" x2="21" y2="9"></line>
                            <line x1="3" y1="15" x2="21" y2="15"></line>
                        </svg>
                    </div>
                    <h3 className="feature-title">Kanban Boards</h3>
                    <p className="feature-desc">Visualize your tasks, drag and drop columns, track progression seamlessly, and prioritize your team's focus.</p>
                </div>

                <div className="feature-card">
                    <div className="feature-icon" style={{ background: 'rgba(6, 182, 212, 0.1)', color: '#22d3ee' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="20" x2="18" y2="10"></line>
                            <line x1="12" y1="20" x2="12" y2="4"></line>
                            <line x1="6" y1="20" x2="6" y2="14"></line>
                        </svg>
                    </div>
                    <h3 className="feature-title">Deep Metrics</h3>
                    <p className="feature-desc">Monitor project statistics, complete rates, and velocity with automated charts and performance indicators.</p>
                </div>

                <div className="feature-card">
                    <div className="feature-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#34d399' }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                    </div>
                    <h3 className="feature-title">Team Collaboration</h3>
                    <p className="feature-desc">Assign tasks to teammates, coordinate roles, and drive project execution with transparent responsibilities.</p>
                </div>
            </div>

            <div style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                © 2026 ApexFlow Inc. Designed for premium team performance.
            </div>
        </div>
    );
};

export default WelcomePage;