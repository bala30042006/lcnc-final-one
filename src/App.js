import React, { useState, useEffect } from 'react';
import './App.css';
import './Fertility.css';

// Import components
import PatientDetailsPage from './components/PatientDetailsPage';
import PatientProfilePage from './components/PatientProfilePage';
import ReportGenerationPage from './components/ReportGenerationPage';
import ReportPreviewPage from './components/ReportPreviewPage';
import FertilityPage from './components/FertilityPage';
import FertilityCreatePage from './components/FertilityCreatePage';
import FertilityFillPage from './components/FertilityFillFormPage';
import FertilityTemplateEditor from './components/FertilityTemplateEditor';
import DashboardPage from './components/DashboardPage';

// Main App component with navigation matching the workflow
function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Handle hash-based navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) || 'dashboard';
      setCurrentPage(hash);
    };

    // Set initial page based on hash
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);
    
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Toggle sidebar
  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (window.innerWidth <= 768 && sidebarOpen) {
        const sidebar = document.querySelector('.sidebar');
        const toggle = document.querySelector('.sidebar-toggle');
        if (sidebar && !sidebar.contains(e.target) && toggle && !toggle.contains(e.target)) {
          setSidebarOpen(false);
        }
      }
    };

    if (sidebarOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [sidebarOpen]);

  // Navigation component with sidebar matching the images
  const Navigation = () => (
    <nav className="nav">
      <div className="nav-header">
        <div className="nav-logo">
          <span className="logo-icon"></span>
          <span className="logo-text">I.N.H.M.S</span>
        </div>
        <div className="nav-subtitle">Intelligent Healthcare Management</div>
      </div>
      <div className="nav-links">
        <a 
          href="#dashboard"
          className={`nav-link ${currentPage === 'dashboard' ? 'active' : ''}`}
          onClick={() => setCurrentPage('dashboard')}
        >
          <span className="nav-icon"></span>
          <span className="nav-text">Dashboard</span>
        </a>
        <a 
          href="#patient-details"
          className={`nav-link ${currentPage === 'patient-details' ? 'active' : ''}`}
          onClick={() => setCurrentPage('patient-details')}
        >
          <span className="nav-icon"></span>
          <span className="nav-text">Patient Details</span>
        </a>
        <a 
          href="#patient-profile"
          className={`nav-link ${currentPage === 'patient-profile' ? 'active' : ''}`}
          onClick={() => setCurrentPage('patient-profile')}
        >
          <span className="nav-icon"></span>
          <span className="nav-text">Patient Profile</span>
        </a>
        <a 
          href="#report-generation"
          className={`nav-link ${currentPage === 'report-generation' ? 'active' : ''}`}
          onClick={() => setCurrentPage('report-generation')}
        >
          <span className="nav-icon"></span>
          <span className="nav-text">Patient Reports</span>
        </a>
        <a 
          href="#report-preview"
          className={`nav-link ${currentPage === 'report-preview' ? 'active' : ''}`}
          onClick={() => setCurrentPage('report-preview')}
        >
          <span className="nav-icon"></span>
          <span className="nav-text">Report Preview</span>
        </a>
        <a 
          href="#fertility"
          className={`nav-link ${currentPage === 'fertility' ? 'active' : ''}`}
          onClick={() => setCurrentPage('fertility')}
        >
          <span className="nav-icon"></span>
          <span className="nav-text">Fertility</span>
        </a>
      </div>
    </nav>
  );

  // Main layout with sidebar
  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <Navigation />
      </div>

      {/* Toggle Button - Modern Hamburger Style */}
      <button 
        className={`sidebar-toggle ${sidebarOpen ? 'open' : 'closed'}`}
        onClick={toggleSidebar}
        aria-label="Toggle sidebar"
        title={sidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
      >
        <div className="hamburger-menu">
          <span className={`hamburger-line ${sidebarOpen ? 'line-1-open' : 'line-1-closed'}`}></span>
          <span className={`hamburger-line ${sidebarOpen ? 'line-2-open' : 'line-2-closed'}`}></span>
          <span className={`hamburger-line ${sidebarOpen ? 'line-3-open' : 'line-3-closed'}`}></span>
        </div>
        <span className="toggle-text">{sidebarOpen ? 'Menu' : 'Menu'}</span>
      </button>

      {/* Main Content Area */}
      <div className={`main-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <div className="container">
          {currentPage === 'patient-details' && <PatientDetailsPage />}
          {currentPage === 'patient-profile' && <PatientProfilePage />}
          {currentPage === 'report-generation' && <ReportGenerationPage />}
          {currentPage === 'report-preview' && <ReportPreviewPage />}
          
          {/* Placeholder pages for other navigation items */}
          {currentPage === 'dashboard' && <DashboardPage />}
          {currentPage === 'billing' && (
            <div style={{ padding: '20px' }}>
              <h2>Patient Billing</h2>
              <p>Billing management would go here.</p>
            </div>
          )}
          {currentPage === 'appointment' && (
            <div style={{ padding: '20px' }}>
              <h2>Appointment</h2>
              <p>Appointment scheduling would go here.</p>
            </div>
          )}
          {currentPage === 'users' && (
            <div style={{ padding: '20px' }}>
              <h2>User List</h2>
              <p>User management would go here.</p>
            </div>
          )}
          {currentPage === 'inventory' && (
            <div style={{ padding: '20px' }}>
              <h2>Drug Inventory</h2>
              <p>Inventory management would go here.</p>
            </div>
          )}
          {currentPage === 'inpatient' && (
            <div style={{ padding: '20px' }}>
              <h2>In Patient</h2>
              <p>Inpatient management would go here.</p>
            </div>
          )}
          {currentPage === 'fertility' && <FertilityPage />}
          {currentPage === 'fertility-create' && <FertilityCreatePage />}
          {currentPage === 'fertility-fill' && <FertilityFillPage />}
          {currentPage === 'fertility-template' && <FertilityTemplateEditor />}
          {currentPage === 'reports' && (
            <div style={{ padding: '20px' }}>
              <h2>Reports</h2>
              <p>General reports would go here.</p>
            </div>
          )}
          {currentPage === 'charts' && (
            <div style={{ padding: '20px' }}>
              <h2>Charts</h2>
              <p>Charts and analytics would go here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
