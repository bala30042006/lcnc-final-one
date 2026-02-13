import React, { useState } from 'react';
import '../styles/MedicationsGrid.css';

const MedicationsGrid = ({ 
  medications = [], 
  onMedicationsChange,
  title = 'Medications Prescription',
  className = ''
}) => {
  const [isAddingMedication, setIsAddingMedication] = useState(false);
  const [newMedication, setNewMedication] = useState({
    name: '',
    dosage: '',
    frequency: '',
    duration: '',
    route: '',
    instructions: ''
  });

  const medicationTemplates = [
    { name: 'Paracetamol', dosage: '500mg', frequency: '3 times daily', duration: '5 days', route: 'Oral' },
    { name: 'Ibuprofen', dosage: '400mg', frequency: '3 times daily', duration: '7 days', route: 'Oral' },
    { name: 'Amoxicillin', dosage: '500mg', frequency: '3 times daily', duration: '7 days', route: 'Oral' },
    { name: 'Omeprazole', dosage: '20mg', frequency: 'Once daily', duration: '14 days', route: 'Oral' },
    { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', duration: '30 days', route: 'Oral' },
    { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', duration: '30 days', route: 'Oral' }
  ];

  const routes = ['Oral', 'IV', 'IM', 'Topical', 'Inhalation', 'Rectal', 'Sublingual'];
  const frequencies = [
    'Once daily', 'Twice daily', '3 times daily', '4 times daily',
    'Every 4 hours', 'Every 6 hours', 'Every 8 hours', 'Every 12 hours',
    'As needed', 'Before meals', 'After meals', 'At bedtime'
  ];

  const handleAddMedication = () => {
    if (newMedication.name.trim()) {
      const medicationWithId = {
        ...newMedication,
        id: Date.now().toString()
      };
      const updatedMedications = [...medications, medicationWithId];
      if (onMedicationsChange) {
        onMedicationsChange(updatedMedications);
      }
      setNewMedication({
        name: '',
        dosage: '',
        frequency: '',
        duration: '',
        route: '',
        instructions: ''
      });
      setIsAddingMedication(false);
    }
  };

  const handleUpdateMedication = (id, field, value) => {
    const updatedMedications = medications.map(med => 
      med.id === id ? { ...med, [field]: value } : med
    );
    if (onMedicationsChange) {
      onMedicationsChange(updatedMedications);
    }
  };

  const handleDeleteMedication = (id) => {
    const updatedMedications = medications.filter(med => med.id !== id);
    if (onMedicationsChange) {
      onMedicationsChange(updatedMedications);
    }
  };

  const handleUseTemplate = (template) => {
    setNewMedication({
      ...template,
      instructions: ''
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      handleAddMedication();
    }
  };

  return (
    <div className={`medications-grid-container ${className}`}>
      <div className="medications-header">
        <h3 className="medications-title">{title}</h3>
        <button 
          className="btn btn-primary"
          onClick={() => setIsAddingMedication(true)}
        >
          + Add Medication
        </button>
      </div>

      {isAddingMedication && (
        <div className="add-medication-form">
          <div className="form-header">
            <h4>Add New Medication</h4>
            <button 
              className="close-btn"
              onClick={() => setIsAddingMedication(false)}
            >
              ×
            </button>
          </div>
          
          <div className="medication-templates">
            <p className="templates-label">Quick templates:</p>
            <div className="templates-grid">
              {medicationTemplates.map((template, index) => (
                <button
                  key={index}
                  className="template-btn"
                  onClick={() => handleUseTemplate(template)}
                >
                  {template.name} ({template.dosage})
                </button>
              ))}
            </div>
          </div>

          <div className="medication-form-grid">
            <div className="form-group">
              <label>Medication Name *</label>
              <input
                type="text"
                value={newMedication.name}
                onChange={(e) => setNewMedication({...newMedication, name: e.target.value})}
                placeholder="e.g., Paracetamol"
                className="form-input"
                onKeyPress={handleKeyPress}
              />
            </div>

            <div className="form-group">
              <label>Dosage *</label>
              <input
                type="text"
                value={newMedication.dosage}
                onChange={(e) => setNewMedication({...newMedication, dosage: e.target.value})}
                placeholder="e.g., 500mg"
                className="form-input"
                onKeyPress={handleKeyPress}
              />
            </div>

            <div className="form-group">
              <label>Route</label>
              <select
                value={newMedication.route}
                onChange={(e) => setNewMedication({...newMedication, route: e.target.value})}
                className="form-select"
              >
                <option value="">Select route...</option>
                {routes.map(route => (
                  <option key={route} value={route}>{route}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Frequency</label>
              <select
                value={newMedication.frequency}
                onChange={(e) => setNewMedication({...newMedication, frequency: e.target.value})}
                className="form-select"
              >
                <option value="">Select frequency...</option>
                {frequencies.map(freq => (
                  <option key={freq} value={freq}>{freq}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Duration</label>
              <input
                type="text"
                value={newMedication.duration}
                onChange={(e) => setNewMedication({...newMedication, duration: e.target.value})}
                placeholder="e.g., 7 days"
                className="form-input"
                onKeyPress={handleKeyPress}
              />
            </div>

            <div className="form-group full-width">
              <label>Special Instructions</label>
              <textarea
                value={newMedication.instructions}
                onChange={(e) => setNewMedication({...newMedication, instructions: e.target.value})}
                placeholder="e.g., Take with food, avoid alcohol..."
                className="form-textarea"
                rows={2}
              />
            </div>
          </div>

          <div className="form-actions">
            <button 
              className="btn btn-secondary"
              onClick={() => setIsAddingMedication(false)}
            >
              Cancel
            </button>
            <button 
              className="btn btn-primary"
              onClick={handleAddMedication}
              disabled={!newMedication.name.trim() || !newMedication.dosage.trim()}
            >
              Add Medication
            </button>
          </div>
        </div>
      )}

      <div className="medications-list">
        {medications.length === 0 ? (
          <div className="empty-medications">
            <div className="empty-icon">Rx</div>
            <h4>No Medications Added</h4>
            <p>Click "Add Medication" to prescribe medications for the patient</p>
            <button 
              className="btn btn-primary"
              onClick={() => setIsAddingMedication(true)}
            >
              + Add First Medication
            </button>
          </div>
        ) : (
          <div className="medications-grid">
            {medications.map((medication, index) => (
              <div key={medication.id || index} className="medication-card">
                <div className="medication-header">
                  <h4 className="medication-name">{medication.name}</h4>
                  <button
                    className="delete-medication-btn"
                    onClick={() => handleDeleteMedication(medication.id)}
                    title="Delete medication"
                  >
                    Delete
                  </button>
                </div>
                
                <div className="medication-details">
                  <div className="detail-row">
                    <span className="detail-label">Dosage:</span>
                    <input
                      type="text"
                      value={medication.dosage || ''}
                      onChange={(e) => handleUpdateMedication(medication.id, 'dosage', e.target.value)}
                      className="detail-input"
                    />
                  </div>
                  
                  <div className="detail-row">
                    <span className="detail-label">Route:</span>
                    <select
                      value={medication.route || ''}
                      onChange={(e) => handleUpdateMedication(medication.id, 'route', e.target.value)}
                      className="detail-select"
                    >
                      <option value="">Select...</option>
                      {routes.map(route => (
                        <option key={route} value={route}>{route}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="detail-row">
                    <span className="detail-label">Frequency:</span>
                    <select
                      value={medication.frequency || ''}
                      onChange={(e) => handleUpdateMedication(medication.id, 'frequency', e.target.value)}
                      className="detail-select"
                    >
                      <option value="">Select...</option>
                      {frequencies.map(freq => (
                        <option key={freq} value={freq}>{freq}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="detail-row">
                    <span className="detail-label">Duration:</span>
                    <input
                      type="text"
                      value={medication.duration || ''}
                      onChange={(e) => handleUpdateMedication(medication.id, 'duration', e.target.value)}
                      className="detail-input"
                      placeholder="e.g., 7 days"
                    />
                  </div>
                  
                  <div className="detail-row full-width">
                    <span className="detail-label">Instructions:</span>
                    <textarea
                      value={medication.instructions || ''}
                      onChange={(e) => handleUpdateMedication(medication.id, 'instructions', e.target.value)}
                      className="detail-textarea"
                      placeholder="Special instructions..."
                      rows={2}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {medications.length > 0 && (
        <div className="medications-summary">
          <p><strong>Total Medications:</strong> {medications.length}</p>
          <div className="summary-actions">
            <button className="btn btn-secondary btn-sm">
              Copy Prescription
            </button>
            <button className="btn btn-secondary btn-sm">
              Print Prescription
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicationsGrid;
