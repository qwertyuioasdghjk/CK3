import React from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-container">
          <div className="logo-icon">
            <div></div>
            <div></div>
          </div>
          <div>
            <div className="logo-text">Dashstack</div>
            <div className="logo-sub">Enterprise Admin</div>
          </div>
        </div>
        
        <ul className="nav-links">
          <li className="nav-item active">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 4H10V10H4V4ZM14 4H20V10H14V4ZM4 14H10V20H4V14ZM14 14H20V20H14V14Z"/>
            </svg>
            Overview
          </li>
          <li className="nav-item">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 3V21H21V19H5V3H3ZM19 9L15 13L11 9L6 14L7.5 15.5L11 12L15 16L20.5 10.5L19 9Z"/>
            </svg>
            Analytics
          </li>
          <li className="nav-item">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z"/>
            </svg>
            Team
          </li>
          <li className="nav-item">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 6H12L10 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V8C22 6.9 21.1 6 20 6ZM20 18H4V8H20V18Z"/>
            </svg>
            Projects
          </li>
          <li className="nav-item">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M19.14 12.94C19.19 12.63 19.22 12.32 19.22 12C19.22 11.68 19.19 11.37 19.14 11.06L21.16 9.48C21.34 9.34 21.39 9.08 21.28 8.87L19.37 5.56C19.25 5.35 19.01 5.27 18.8 5.34L16.42 6.3C15.93 5.92 15.39 5.6 14.8 5.36L14.44 2.82C14.41 2.59 14.21 2.41 13.98 2.41H10.02C9.79 2.41 9.59 2.59 9.56 2.82L9.2 5.36C8.61 5.6 8.07 5.92 7.58 6.3L5.2 5.34C4.99 5.27 4.75 5.35 4.63 5.56L2.72 8.87C2.61 9.08 2.66 9.34 2.84 9.48L4.86 11.06C4.81 11.37 4.78 11.68 4.78 12C4.78 12.32 4.81 12.63 4.86 12.94L2.84 14.52C2.66 14.66 2.61 14.92 2.72 15.13L4.63 18.44C4.75 18.65 4.99 18.73 5.2 18.66L7.58 17.7C8.07 18.08 8.61 18.4 9.2 18.64L9.56 21.18C9.59 21.41 9.79 21.59 10.02 21.59H13.98C14.21 21.59 14.41 21.41 14.44 21.18L14.8 18.64C15.39 18.4 15.93 18.08 16.42 17.7L18.8 18.66C19.01 18.73 19.25 18.65 19.37 18.44L21.28 15.13C21.39 14.92 21.34 14.66 21.16 14.52L19.14 12.94ZM12 15.5C10.07 15.5 8.5 13.93 8.5 12C8.5 10.07 10.07 8.5 12 8.5C13.93 8.5 15.5 10.07 15.5 12C15.5 13.93 13.93 15.5 12 15.5Z"/>
            </svg>
            Settings
          </li>
        </ul>
        
        <div className="system-status">
          <div className="status-title">System Status</div>
          <div className="status-bar-bg">
            <div className="status-bar-fill"></div>
          </div>
          <div className="status-text">80% Resources utilized</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="topbar">
          <div className="search-bar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="#A3AED0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 21L16.65 16.65" stroke="#A3AED0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <input type="text" placeholder="Search dashboard..." />
          </div>
          
          <div className="topbar-actions">
            <div className="topbar-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="19" cy="5" r="3" fill="#ef4444" stroke="white" strokeWidth="2" />
              </svg>
            </div>
            <div className="topbar-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M9.09009 9.00001C9.32519 8.33168 9.78924 7.76812 10.4 7.40914C11.0108 7.05017 11.729 6.91895 12.4273 7.03872C13.1255 7.1585 13.7589 7.52153 14.2152 8.06354C14.6714 8.60554 14.9211 9.29153 14.9201 10C14.9201 12 11.9201 13 11.9201 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 17H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            
            <div style={{ width: 1, height: 24, background: 'var(--border)' }}></div>
            
            <div className="user-profile">
              <div className="user-info">
                <span className="user-name">Adina J. Dash</span>
                <span className="user-role">Super Admin</span>
              </div>
              <img src="https://i.pravatar.cc/150?img=47" alt="Profile" className="user-avatar" />
            </div>
          </div>
        </header>

        <div className="page-header">
          <h1>Dashboard Overview</h1>
          <p>Welcome back, Adina. Here's what's happening today.</p>
        </div>

        <div className="stats-grid">
          <div className="card stat-card">
            <div className="stat-icon" style={{ background: '#F4F7FE' }}>
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 11C17.66 11 18.99 9.66 18.99 8C18.99 6.34 17.66 5 16 5C14.34 5 13 6.34 13 8C13 9.66 14.34 11 16 11ZM8 11C9.66 11 10.99 9.66 10.99 8C10.99 6.34 9.66 5 8 5C6.34 5 5 6.34 5 8C5 9.66 6.34 11 8 11ZM8 13C5.67 13 1 14.17 1 16.5V19H15V16.5C15 14.17 10.33 13 8 13ZM16 13C15.71 13 15.38 13.02 15.03 13.05C16.19 13.89 17 15.02 17 16.5V19H23V16.5C23 14.17 18.33 13 16 13Z"/>
              </svg>
            </div>
            <div className="stat-info">
              <div className="stat-title">Total Users</div>
              <div className="stat-value">
                12,345
                <span className="stat-badge">+12% from last week</span>
              </div>
            </div>
          </div>
          
          <div className="card stat-card">
            <div className="stat-icon" style={{ background: '#F4F7FE' }}>
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 10V3L4 14H11V21L20 10H13Z"/>
              </svg>
            </div>
            <div className="stat-info">
              <div className="stat-title">Active Sessions</div>
              <div className="stat-value">
                1,234
                <span className="stat-badge">+5% from yesterday</span>
              </div>
            </div>
          </div>
          
          <div className="card stat-card">
            <div className="stat-icon" style={{ background: '#F4F7FE' }}>
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13 19.93C9.46 19.43 6.57 16.54 6.07 13H13V19.93ZM6.07 11C6.57 7.46 9.46 4.57 13 4.07V11H6.07ZM15 4.07C18.54 4.57 21.43 7.46 21.93 11H15V4.07ZM15 19.93V13H21.93C21.43 16.54 18.54 19.43 15 19.93Z"/>
              </svg>
            </div>
            <div className="stat-info">
              <div className="stat-title">Data Synced</div>
              <div className="stat-value" style={{ gap: 0, justifyContent: 'space-between', width: '100%' }}>
                45.2 GB
                <span className="stat-date">Updated 5 mins ago</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card chart-card">
          <div className="card-header">
            <div>
              <h3 className="card-title">Revenue Report</h3>
              <p className="card-subtitle">Monthly fiscal performance and growth projections</p>
            </div>
            <div className="chart-tabs">
              <div className="chart-tab active">Monthly</div>
              <div className="chart-tab">Quarterly</div>
              <div className="chart-tab">Annually</div>
            </div>
          </div>
          
          <div className="chart-container">
            <div className="chart-grid-line" style={{ bottom: '25%' }}></div>
            <div className="chart-grid-line" style={{ bottom: '50%' }}></div>
            <div className="chart-grid-line" style={{ bottom: '75%' }}></div>
            <div className="chart-grid-line" style={{ bottom: '100%' }}></div>
            
            <div className="chart-bar-group">
              <div className="chart-bar-bg" style={{ height: '40%' }}></div>
              <div className="chart-bar-fill" style={{ height: '25%' }}></div>
              <span className="chart-label">Jan</span>
            </div>
            <div className="chart-bar-group">
              <div className="chart-bar-bg" style={{ height: '45%' }}></div>
              <div className="chart-bar-fill" style={{ height: '35%' }}></div>
              <span className="chart-label">Feb</span>
            </div>
            <div className="chart-bar-group">
              <div className="chart-bar-bg" style={{ height: '35%' }}></div>
              <div className="chart-bar-fill" style={{ height: '20%' }}></div>
              <span className="chart-label">Mar</span>
            </div>
            <div className="chart-bar-group">
              <div className="chart-bar-bg" style={{ height: '60%' }}></div>
              <div className="chart-bar-fill" style={{ height: '45%' }}></div>
              <span className="chart-label">Apr</span>
            </div>
            <div className="chart-bar-group">
              <div className="chart-bar-bg" style={{ height: '50%' }}></div>
              <div className="chart-bar-fill" style={{ height: '38%' }}></div>
              <span className="chart-label">May</span>
            </div>
            <div className="chart-bar-group">
              <div className="chart-bar-bg" style={{ height: '80%' }}></div>
              <div className="chart-bar-fill" style={{ height: '65%' }}></div>
              <span className="chart-label">Jun</span>
            </div>
          </div>
          
          <div className="chart-legend">
            <div className="legend-item">
              <div className="legend-header">
                <div className="legend-dot" style={{ background: 'var(--primary)' }}></div>
                Total Sales
              </div>
              <div className="legend-value">$245,670</div>
            </div>
            <div className="legend-item">
              <div className="legend-header">
                <div className="legend-dot" style={{ background: 'var(--primary-light)' }}></div>
                Target Revenue
              </div>
              <div className="legend-value">$300,000</div>
            </div>
          </div>
        </div>

        <div className="bottom-grid">
          <div className="card">
            <div className="projects-header">
              <h3 className="card-title" style={{ marginBottom: 0 }}>Recent Projects</h3>
              <a href="#" style={{ fontSize: 14 }}>View All</a>
            </div>
            
            <div className="project-item">
              <div className="project-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 20L14 4M18 8L22 12L18 16M6 16L2 12L6 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="project-info">
                <div className="project-name">API Integration Layer</div>
                <div className="project-date">Last updated 2h ago</div>
              </div>
              <div className="project-arrow">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
            
            <div className="project-item">
              <div className="project-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 6H20M4 12H20M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
                </svg>
              </div>
              <div className="project-info">
                <div className="project-name">Customer Portal Redesign</div>
                <div className="project-date">Last updated 5h ago</div>
              </div>
              <div className="project-arrow">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
          
          <div className="card upgrade-card">
            <div className="upgrade-content">
              <h3>System Upgrade</h3>
              <p>Version 2.4.0 is now available with enhanced security features.</p>
              <button className="btn">Learn More</button>
            </div>
            <svg className="rocket-illustration" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M13.13 2.13005C12.35 1.35005 11.08 1.35005 10.3 2.13005L2.12999 10.3001C1.34999 11.0801 1.34999 12.3501 2.12999 13.1301L10.3 21.3001C11.08 22.0801 12.35 22.0801 13.13 21.3001L21.3 13.1301C22.08 12.3501 22.08 11.0801 21.3 10.3001L13.13 2.13005ZM12.04 19.8301L3.58999 11.3801C3.19999 10.9901 3.19999 10.3601 3.58999 9.97005C3.97999 9.58005 4.60999 9.58005 4.99999 9.97005L13.45 18.4201C13.84 18.8101 13.84 19.4401 13.45 19.8301C13.06 20.2201 12.43 20.2201 12.04 19.8301ZM19.83 13.4501L11.38 21.9001C10.99 22.2901 10.36 22.2901 9.97 21.9001C9.58 21.5101 9.58 20.8801 9.97 20.4901L18.42 12.0401C18.81 11.6501 19.44 11.6501 19.83 12.0401C20.22 12.4301 20.22 13.0601 19.83 13.4501Z"/>
              <path d="M21.1301 2.87C19.9601 1.7 18.0601 1.7 16.8901 2.87L9.82007 9.94002C8.65007 11.11 8.65007 13.01 9.82007 14.18C10.9901 15.35 12.8901 15.35 14.0601 14.18L21.1301 7.11002C22.3001 5.94002 22.3001 4.04 21.1301 2.87ZM12.6501 12.77C12.2601 13.16 11.6301 13.16 11.2401 12.77C10.8501 12.38 10.8501 11.75 11.2401 11.36L14.0701 8.53002C14.4601 8.14002 15.0901 8.14002 15.4801 8.53002C15.8701 8.92002 15.8701 9.55002 15.4801 9.94002L12.6501 12.77Z"/>
            </svg>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
