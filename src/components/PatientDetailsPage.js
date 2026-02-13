import React, { useState, useEffect } from 'react';
import { useToast } from './Toast';
import './PatientDetailsPage.css';

// Patient Details Page - Modern Patient list dashboard
const PatientDetailsPage = () => {
  const { success, error } = useToast();
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState('patient-details');

  // Load patients from localStorage
  useEffect(() => {
    const savedPatients = localStorage.getItem('patients');
    if (savedPatients) {
      try {
        setPatients(JSON.parse(savedPatients));
      } catch (error) {
        console.error('Error loading patients:', error);
      }
    } else {
      // Initialize with sample data
      const samplePatients = [
        {
          id: 'ASCAS75260',
          name: 'Mr TEST TAMIL',
          email: 'test.tamil@example.com',
          phoneNumber: '+91 9876543210',
          date: '2024-12-15',
          createdAt: new Date().toISOString()
        },
        {
          id: 'ASCAS03579',
          name: 'Mrs NANDHINI E',
          email: 'nandhini@example.com',
          phoneNumber: '+91 9876543211',
          date: '2024-12-20',
          createdAt: new Date().toISOString()
        },
        {
          id: 'ASCAS12345',
          name: 'Dr JOHN SMITH',
          email: '',
          phoneNumber: '+91 9876543212',
          date: '2024-12-25',
          createdAt: new Date().toISOString()
        }
      ];
      setPatients(samplePatients);
      localStorage.setItem('patients', JSON.stringify(samplePatients));
    }
  }, []);

  // Filter patients based on search term
  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle edit action - navigate to patient profile
  const handleEdit = (patientId) => {
    localStorage.setItem('selectedPatientId', patientId);
    window.location.hash = '#patient-profile';
  };

  // Handle delete patient
  const handleDelete = (patientId) => {
    const patient = patients.find(p => p.id === patientId);
    if (window.confirm(`Are you sure you want to delete patient "${patient?.name || patientId}"?`)) {
      const updatedPatients = patients.filter(p => p.id !== patientId);
      setPatients(updatedPatients);
      localStorage.setItem('patients', JSON.stringify(updatedPatients));
      success(`Patient "${patient?.name || patientId}" deleted successfully`);
    }
  };

  return (
    <div className="page-wrapper">
      {/* Modern Header Card */}
      <div className="page-header-card">
        <div className="header-content">
          <div>
            <h1 className="page-title">Patient Management</h1>
            <p className="page-subtitle">Manage and track all patient records</p>
          </div>
          <button 
            className="btn btn-primary-modern"
            onClick={() => {
              localStorage.setItem('selectedPatientId', 'new');
              window.location.hash = '#patient-profile';
            }}
          >
            <span className="btn-icon">+</span>
            Add New Patient
          </button>
        </div>
      </div>

      {/* Search and Filter Card */}
      <div className="search-filter-card">
        <div className="search-container">
          <span className="search-icon"></span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by name, ID, or email..."
            className="modern-search-input"
          />
        </div>
        <div className="patient-count-badge">
          <span className="count-number">{filteredPatients.length}</span>
          <span className="count-label">Patients</span>
        </div>
      </div>

      {/* Modern Patient Table Card */}
      <div className="table-card-modern">
        <div className="table-header-modern">
          <h3>Patient Records</h3>
          <div className="table-stats">
            <span>Total: {patients.length}</span>
            <span>Showing: {filteredPatients.length}</span>
          </div>
        </div>
        
        {filteredPatients.length === 0 ? (
          <div className="empty-state-modern">
            <div className="empty-icon"></div>
            <h3>No Patients Found</h3>
            <p>Try adjusting your search criteria or add a new patient</p>
          </div>
        ) : (
          <div className="table-container-modern">
            <table className="modern-table">
              <thead>
                <tr>
                  <th>Patient ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone Number</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((patient, index) => (
                  <tr key={patient.id} className="table-row-modern" style={{ animationDelay: `${index * 0.05}s` }}>
                    <td>
                      <span className="patient-id-badge">{patient.id}</span>
                    </td>
                    <td>
                      <div className="patient-name-cell">
                        <span className="name-icon"></span>
                        <span className="name-text">{patient.name}</span>
                      </div>
                    </td>
                    <td>
                      <span className="email-cell">
                        {patient.email || <span className="no-data">—</span>}
                      </span>
                    </td>
                    <td>
                      <span className="phone-cell">{patient.phoneNumber}</span>
                    </td>
                    <td>
                      <span className="date-cell">{patient.date}</span>
                    </td>
                    <td>
                      <div className="action-buttons-modern">
                        <button
                          onClick={() => handleEdit(patient.id)}
                          className="action-btn-icon preview-btn-icon"
                          title="View Patient Profile"
                          aria-label="View Patient Profile"
                        >
                          <svg className="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                          </svg>
                          <span className="action-tooltip">View Profile</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default PatientDetailsPage;
