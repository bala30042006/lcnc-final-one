import React, { useState, useEffect } from 'react';
import './DashboardPage.css';

const DashboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPatientsVisited: 15873,
    monthlyGrowth: 12,
    successfulPregnancies: 9210,
    pregnancyRate: 82,
    cyclesStations: 9210,
    cyclesRate: 84,
    consultations: {
      SAN: 14105,
      '90s': 14105,
      '904': 15502
    },
    upcomingAppointments: 16502,
    appointmentRate: 18.69,
    monthlyData: [
      { month: 'Jan', value: 1200 },
      { month: 'Feb', value: 1450 },
      { month: 'Mar', value: 1680 },
      { month: 'Apr', value: 1920 },
      { month: 'May', value: 2150 },
      { month: 'Jun', value: 2380 }
    ]
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Main Content - Full Width */}
      <div className="dashboard-main">
        {/* First Row */}
        <div className="dashboard-row">
          {/* About Us / Total Patients Visited */}
          <div className="dashboard-card about-us-card">
            <div className="card-header">
              <h2>ABOUT US</h2>
              <div className="header-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 2.59 5.98L12 22l-7.59-4.88L2 14.14l5-4.87 6.91-1.01L12 2z"/>
                </svg>
              </div>
            </div>
            <div className="card-content">
              <div className="about-us-content">
                <div className="fertility-image">
                  <img src="/assets/246cd742-3545-4ae3-999e-fa76b1527a26.jpg" alt="Fertility Hospital" />
                </div>
                <div className="hospital-info">
                  <h3>Welcome to Our Fertility Center</h3>
                  <p>
                    We are dedicated to providing comprehensive fertility care with compassion and excellence. 
                    Our state-of-the-art facility combines advanced medical technology with personalized care 
                    to help you achieve your dream of parenthood.
                  </p>
                  <div className="hospital-highlights">
                    <div className="highlight-item">
                      <span className="highlight-icon">🏥</span>
                      <span className="highlight-text">Advanced Medical Technology</span>
                    </div>
                    <div className="highlight-item">
                      <span className="highlight-icon">👨‍⚕️</span>
                      <span className="highlight-text">Expert Fertility Specialists</span>
                    </div>
                    <div className="highlight-item">
                      <span className="highlight-icon">💝</span>
                      <span className="highlight-text">Personalized Care Plans</span>
                    </div>
                    <div className="highlight-item">
                      <span className="highlight-icon">🔬</span>
                      <span className="highlight-text">Latest Treatment Methods</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="main-stat">
                <span className="stat-number">{stats.totalPatientsVisited.toLocaleString()}</span>
                <span className="stat-label">TOTAL PATIENTS VISITED</span>
              </div>
              <div className="stat-change positive">
                <span>+{stats.monthlyGrowth}% this month</span>
              </div>
            </div>
          </div>

        </div>

        {/* Second Row */}
        <div className="dashboard-row">
          {/* Patient View Overview */}
          <div className="dashboard-card patient-overview-card">
            <div className="card-header">
              <h2>PATIENT VIEW OVERVIEW</h2>
              <div className="header-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="8.5" cy="7" r="4"/>
                  <path d="M20 8v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8"/>
                </svg>
              </div>
            </div>
            <div className="card-content">
              <div className="patient-overview-stats">
                <div className="patient-stat-item">
                  <div className="stat-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="#3498db">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <div className="stat-info">
                    <div className="stat-number">1,248</div>
                    <div className="stat-label">Total Patients</div>
                  </div>
                </div>
                <div className="patient-stat-item">
                  <div className="stat-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="#27ae60">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 2.59 5.98L12 22l-7.59-4.88L2 14.14l5-4.87 6.91-1.01L12 2z"/>
                    </svg>
                  </div>
                  <div className="stat-info">
                    <div className="stat-number">892</div>
                    <div className="stat-label">Active Patients</div>
                  </div>
                </div>
                <div className="patient-stat-item">
                  <div className="stat-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="#f39c12">
                      <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                    </svg>
                  </div>
                  <div className="stat-info">
                    <div className="stat-number">356</div>
                    <div className="stat-label">New This Month</div>
                  </div>
                </div>
              </div>
              <div className="patient-demographics">
                <div className="demographic-item">
                  <span className="demographic-label">Age Groups:</span>
                  <div className="age-bars">
                    <div className="age-bar">
                      <span className="age-range">25-30</span>
                      <div className="bar-container">
                        <div className="bar-fill" style={{ width: '45%' }}></div>
                      </div>
                    </div>
                    <div className="age-bar">
                      <span className="age-range">31-35</span>
                      <div className="bar-container">
                        <div className="bar-fill" style={{ width: '30%' }}></div>
                      </div>
                    </div>
                    <div className="age-bar">
                      <span className="age-range">36-40</span>
                      <div className="bar-container">
                        <div className="bar-fill" style={{ width: '25%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Success Rate */}
          <div className="dashboard-card success-rate-card">
            <div className="card-header">
              <h2>SUCCESS RATE</h2>
              <div className="header-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 11H7v2h2v-2zm4 0h-2v2h2v-2zm4 0h-2v2h2v-2zm2-7h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V9h14v11z"/>
                </svg>
              </div>
            </div>
            <div className="card-content">
              <div className="success-metrics">
                <div className="success-circle">
                  <div className="circle-progress-large">
                    <svg className="progress-svg" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="#e9ecef" strokeWidth="10"/>
                      <circle 
                        cx="50" cy="50" r="45" 
                        fill="none" 
                        stroke="#27ae60" 
                        strokeWidth="10"
                        strokeDasharray={`${2 * Math.PI * 45 * 0.85} ${2 * Math.PI * 45}`}
                        transform="rotate(-90 50 50)"
                      />
                    </svg>
                    <div className="progress-text-large">
                      <div className="success-percentage">85%</div>
                      <div className="success-label">Overall Success</div>
                    </div>
                  </div>
                </div>
                <div className="success-breakdown">
                  <div className="success-item">
                    <div className="success-indicator high"></div>
                    <div className="success-info">
                      <div className="success-rate">92%</div>
                      <div className="success-type">IVF Success</div>
                    </div>
                  </div>
                  <div className="success-item">
                    <div className="success-indicator medium"></div>
                    <div className="success-info">
                      <div className="success-rate">78%</div>
                      <div className="success-type">IUI Success</div>
                    </div>
                  </div>
                  <div className="success-item">
                    <div className="success-indicator good"></div>
                    <div className="success-info">
                      <div className="success-rate">85%</div>
                      <div className="success-type">ICSI Success</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

</div>
        </div>
    </div>
  );
};

export default DashboardPage;
