import React, { useState, useEffect } from 'react';
import { useToast } from './Toast';

// Patient Profile Page - Patient profile and history with report generation
const PatientProfilePage = () => {
  const { success, error } = useToast();
  const [patient, setPatient] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showTemplateSelection, setShowTemplateSelection] = useState(false);
  const [patientHistory, setPatientHistory] = useState([]);
  const [formData, setFormData] = useState({});

  // Available report templates
  const reportTemplates = [
    {
      id: 'medical_report',
      name: 'Medical Report',
      description: 'Comprehensive medical examination report',
      fields: ['symptoms', 'diagnosis', 'treatment', 'medications', 'followUp']
    },
    {
      id: 'lab_report',
      name: 'Laboratory Report',
      description: 'Laboratory test results and analysis',
      fields: ['testName', 'result', 'normalRange', 'unit', 'status']
    },
    {
      id: 'discharge_summary',
      name: 'Discharge Summary',
      description: 'Patient discharge summary and instructions',
      fields: ['admissionDate', 'dischargeDate', 'diagnosis', 'procedures', 'medications', 'instructions']
    },
    {
      id: 'progress_report',
      name: 'Progress Report',
      description: 'Patient treatment progress report',
      fields: ['date', 'vitals', 'symptoms', 'response', 'nextSteps']
    }
  ];

  // Initialize comprehensive form data
  const initializeFormData = () => ({
    // Basic info
    id: '',
    name: '',
    email: '',
    phoneNumber: '',
    date: new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
    
    // Demographic Details
    dateOfBirth: '',
    gender: '',
    permanentAddress: '',
    currentAddress: '',
    sameAsPermanentAddress: false,
    alternatePhoneNumber: '',
    maritalStatus: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    emergencyContactRelation: '',
    
    // Identification & Legal Information
    governmentIdType: '',
    governmentIdNumber: '',
    insuranceProvider: '',
    insurancePolicyNumber: '',
    insuranceCardNumber: '',
    consentForms: {
      treatment: false,
      dataUsage: false,
      research: false
    },
    nextOfKinName: '',
    nextOfKinPhone: '',
    nextOfKinRelation: '',
    
    // Medical History
    allergies: {
      medications: '',
      food: '',
      environmental: ''
    },
    currentMedications: '',
    pastSurgeries: '',
    chronicConditions: '',
    familyMedicalHistory: '',
    
    // Administrative & Financial Information
    paymentMethod: '',
    employerName: '',
    employerAddress: '',
    employerPhone: '',
    
    // Visit-Specific Information
    reasonForVisit: '',
    referringPhysician: '',
    departmentToConsult: '',
    doctorToConsult: ''
  });

  // Load patient data
  useEffect(() => {
    const selectedPatientId = localStorage.getItem('selectedPatientId');
    if (selectedPatientId) {
      if (selectedPatientId === 'new') {
        // Create new patient with comprehensive fields
        const newPatient = initializeFormData();
        setPatient(newPatient);
        setIsEditing(true);
        setFormData(newPatient);
      } else {
        // Load existing patient
        const patients = JSON.parse(localStorage.getItem('patients') || '[]');
        const foundPatient = patients.find(p => p.id === selectedPatientId);
        if (foundPatient) {
          setPatient(foundPatient);
          setFormData(foundPatient);
        }
      }
    }

    // Load patient history
    const history = JSON.parse(localStorage.getItem(`patient_history_${selectedPatientId}`) || '[]');
    setPatientHistory(history);
  }, []);

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    // Handle nested objects (like consentForms and allergies)
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  // Save patient data
  const savePatient = () => {
    const requiredFields = ['name', 'phoneNumber', 'dateOfBirth', 'gender'];
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
      error(`Please fill in required fields: ${missingFields.join(', ')}`);
      return;
    }

    const patients = JSON.parse(localStorage.getItem('patients') || '[]');
    
    if (patient.id === '') {
      // Create new patient
      const newPatient = {
        ...formData,
        id: 'ASCAS' + Date.now().toString().slice(-6),
        createdAt: new Date().toISOString()
      };
      patients.push(newPatient);
      localStorage.setItem('patients', JSON.stringify(patients));
      setPatient(newPatient);
      success('New patient created successfully!');
    } else {
      // Update existing patient
      const updatedPatients = patients.map(p => 
        p.id === patient.id ? { ...formData, id: patient.id, createdAt: patient.createdAt } : p
      );
      localStorage.setItem('patients', JSON.stringify(updatedPatients));
      setPatient({ ...formData, id: patient.id, createdAt: patient.createdAt });
      success('Patient profile updated successfully!');
    }
    
    setIsEditing(false);
  };

  // Handle template selection for report generation
  const handleTemplateSelect = (template) => {
    // Store selected template and patient data for report generation
    localStorage.setItem('selectedTemplate', JSON.stringify(template));
    localStorage.setItem('reportPatientData', JSON.stringify(patient));
    window.location.hash = '#report-generation';
  };

  // Cancel editing
  const cancelEdit = () => {
    if (patient.id === '') {
      // Go back to patient list if creating new patient
      window.location.hash = '#patient-details';
    } else {
      setIsEditing(false);
      setFormData(patient);
    }
  };

  if (!patient) {
    return <div style={{ padding: '20px' }}>Loading patient data...</div>;
  }

  return (
    <div className="page-wrapper">
      {/* Modern Header Card */}
      <div className="page-header-card">
        <div className="header-content">
          <div>
            <h1 className="page-title">
              {patient.id ? `Patient Profile` : 'Create New Patient'}
            </h1>
            <p className="page-subtitle">
              {patient.id ? `Patient ID: ${patient.id}` : 'Add a new patient to the system'}
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {patient.id && !isEditing && (
              <>
                <button 
                  className="btn btn-primary-modern"
                  onClick={() => setShowTemplateSelection(true)}
                >
                  Generate Report
                </button>
                <button 
                  className="btn btn-primary-modern"
                  onClick={() => {
                    // Store patient data for fertility form
                    localStorage.setItem('fertilityPatientData', JSON.stringify(patient));
                    window.location.hash = '#fertility-fill';
                  }}
                  style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
                >
                  Fertility Form
                </button>
                <button 
                  className="btn btn-primary-modern"
                  onClick={() => setIsEditing(true)}
                  style={{ background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)' }}
                >
                  Edit Profile
                </button>
                <button 
                  className="btn btn-danger-modern"
                  onClick={() => {
                    if (window.confirm(`Are you sure you want to delete patient "${patient?.name || 'this patient'}"?`)) {
                      // Delete patient from localStorage
                      const savedPatients = localStorage.getItem('patients');
                      if (savedPatients) {
                        try {
                          const patients = JSON.parse(savedPatients);
                          const updatedPatients = patients.filter(p => p.id !== patient.id);
                          localStorage.setItem('patients', JSON.stringify(updatedPatients));
                          success(`Patient "${patient?.name || 'this patient'}" deleted successfully`);
                          // Navigate back to patient details
                          window.location.hash = '#patient-details';
                        } catch (error) {
                          console.error('Error deleting patient:', error);
                          error('Failed to delete patient');
                        }
                      }
                    }
                  }}
                  style={{ background: 'linear-gradient(135deg, #e74c3c 0%, #c0392b 100%)' }}
                >
                  Delete Patient
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Demographic Details Section */}
      <div className="table-card-modern">
        <div className="table-header-modern">
          <h3>1. Demographic Details</h3>
        </div>
        
        <div className="form-grid-modern">
          <div className="form-field-modern">
            <label className="form-label-modern">
              Full Name <span className="required-star">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Enter full name"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              Date of Birth <span className="required-star">*</span>
            </label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              Gender <span className="required-star">*</span>
            </label>
            <select
              name="gender"
              value={formData.gender || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
              <option value="prefer_not_to_say">Prefer not to say</option>
            </select>
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="patient@example.com"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              Primary Contact <span className="required-star">*</span>
            </label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="+91 9876543210"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              <span className="label-icon">📱</span>
              Alternate Contact
            </label>
            <input
              type="tel"
              name="alternatePhoneNumber"
              value={formData.alternatePhoneNumber || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="+91 9876543211"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              Marital Status
            </label>
            <select
              name="maritalStatus"
              value={formData.maritalStatus || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
            >
              <option value="">Select Status</option>
              <option value="single">Single</option>
              <option value="married">Married</option>
              <option value="divorced">Divorced</option>
              <option value="widowed">Widowed</option>
            </select>
          </div>
          
          <div className="form-field-modern full-width">
            <label className="form-label-modern">
              Permanent Address
            </label>
            <textarea
              name="permanentAddress"
              value={formData.permanentAddress || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Enter permanent address"
              rows="2"
            />
          </div>
          
          <div className="form-field-modern full-width">
            <label className="form-label-modern">
              Current Address
            </label>
            <label className="checkbox-label" style={{ marginBottom: '0.5rem' }}>
              <input
                type="checkbox"
                name="sameAsPermanentAddress"
                checked={formData.sameAsPermanentAddress || false}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
              <span>Same as Permanent Address</span>
            </label>
            <textarea
              name="currentAddress"
              value={formData.sameAsPermanentAddress ? formData.permanentAddress : (formData.currentAddress || '')}
              onChange={handleInputChange}
              disabled={!isEditing || formData.sameAsPermanentAddress}
              className="form-input-modern"
              placeholder="Enter current address"
              rows="2"
            />
          </div>
        </div>
      </div>

      {/* Emergency Contact Details */}
      <div className="table-card-modern">
        <div className="table-header-modern">
          <h3>Emergency Contact Details</h3>
        </div>
        
        <div className="form-grid-modern">
          <div className="form-field-modern">
              <label className="form-label-modern">
              Emergency Contact Name
            </label>
            <input
              type="text"
              name="emergencyContactName"
              value={formData.emergencyContactName || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Emergency contact person"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              Emergency Contact Phone
            </label>
            <input
              type="tel"
              name="emergencyContactPhone"
              value={formData.emergencyContactPhone || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="+91 9876543212"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern"> 
              Relationship
            </label>
            <input
              type="text"
              name="emergencyContactRelation"
              value={formData.emergencyContactRelation || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Spouse, Parent, Sibling, etc."
            />
          </div>
        </div>
      </div>

      {/* Identification & Legal Information */}
      <div className="table-card-modern">
        <div className="table-header-modern">
          <h3>2. Identification & Legal Information</h3>
        </div>
        
        <div className="form-grid-modern">
          <div className="form-field-modern">
            <label className="form-label-modern">
              Government ID Type
            </label>
            <select
              name="governmentIdType"
              value={formData.governmentIdType || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
            >
              <option value="">Select ID Type</option>
              <option value="passport">Passport</option>
              <option value="driver_license">Driver's License</option>
              <option value="aadhaar">Aadhaar</option>
              <option value="voter_id">Voter ID</option>
              <option value="pan">PAN Card</option>
            </select>
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern"> 
              ID Number
            </label>
            <input
              type="text"
              name="governmentIdNumber"
              value={formData.governmentIdNumber || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Enter ID number"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              Insurance Provider
            </label>
            <input
              type="text"
              name="insuranceProvider"
              value={formData.insuranceProvider || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Insurance company name"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              Insurance Policy Number
            </label>
            <input
              type="text"
              name="insurancePolicyNumber"
              value={formData.insurancePolicyNumber || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Policy number"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              <span className="label-icon">💳</span>
              Insurance Card Number
            </label>
            <input
              type="text"
              name="insuranceCardNumber"
              value={formData.insuranceCardNumber || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Card number"
            />
          </div>
        </div>
        
        {/* Consent Forms */}
        <div className="consent-section">
          <h4>Consent Forms</h4>
          <div className="checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="consentForms.treatment"
                checked={formData.consentForms?.treatment || false}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
              <span>Treatment Consent</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="consentForms.dataUsage"
                checked={formData.consentForms?.dataUsage || false}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
              <span>Data Usage Consent</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="consentForms.research"
                checked={formData.consentForms?.research || false}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
              <span>Research Participation</span>
            </label>
          </div>
        </div>
        
        {/* Next of Kin */}
        <div className="form-grid-modern">
          <div className="form-field-modern">
            <label className="form-label-modern">
              Next of Kin Name
            </label>
            <input
              type="text"
              name="nextOfKinName"
              value={formData.nextOfKinName || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Next of kin name"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
            
              Next of Kin Phone
            </label>
            <input
              type="tel"
              name="nextOfKinPhone"
              value={formData.nextOfKinPhone || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Phone number"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              Relationship
            </label>
            <input
              type="text"
              name="nextOfKinRelation"
              value={formData.nextOfKinRelation || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Relationship"
            />
          </div>
        </div>
      </div>

      {/* Medical History */}
      <div className="table-card-modern">
        <div className="table-header-modern">
          <h3>3. Medical History</h3>
        </div>
        
        <div className="form-grid-modern">
          <div className="form-field-modern">
            <label className="form-label-modern">
              
              Medication Allergies
            </label>
            <textarea
              name="allergies.medications"
              value={formData.allergies?.medications || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="List medication allergies"
              rows="2"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              Food Allergies
            </label>
            <textarea
              name="allergies.food"
              value={formData.allergies?.food || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="List food allergies"
              rows="2"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              Environmental Allergies
            </label>
            <textarea
              name="allergies.environmental"
              value={formData.allergies?.environmental || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="List environmental allergies"
              rows="2"
            />
          </div>
          
          <div className="form-field-modern full-width">
            <label className="form-label-modern">
              Current Medications
            </label>
            <textarea
              name="currentMedications"
              value={formData.currentMedications || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="List current medications with dosage"
              rows="3"
            />
          </div>
          
          <div className="form-field-modern full-width">
            <label className="form-label-modern">
              Past Surgeries/Hospitalizations
            </label>
            <textarea
              name="pastSurgeries"
              value={formData.pastSurgeries || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="List past surgeries and hospitalizations"
              rows="3"
            />
          </div>
          
          <div className="form-field-modern full-width">
            <label className="form-label-modern">
              Chronic Conditions
            </label>
            <textarea
              name="chronicConditions"
              value={formData.chronicConditions || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Diabetes, hypertension, etc."
              rows="3"
            />
          </div>
          
          <div className="form-field-modern full-width">
            <label className="form-label-modern">
              Family Medical History
            </label>
            <textarea
              name="familyMedicalHistory"
              value={formData.familyMedicalHistory || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Relevant family medical history"
              rows="3"
            />
          </div>
        </div>
      </div>

      {/* Administrative & Financial Information */}
      <div className="table-card-modern">
        <div className="table-header-modern">
          <h3>4. Administrative & Financial Information</h3>
        </div>
        
        <div className="form-grid-modern">
          <div className="form-field-modern">
            <label className="form-label-modern">
              <span className="label-icon">💰</span>
              Payment Method
            </label>
            <select
              name="paymentMethod"
              value={formData.paymentMethod || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
            >
              <option value="">Select Payment Method</option>
              <option value="cash">Cash</option>
              <option value="card">Credit/Debit Card</option>
              <option value="insurance">Insurance Coverage</option>
              <option value="mixed">Mixed Payment</option>
            </select>
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              <span className="label-icon">🏢</span>
              Employer Name
            </label>
            <input
              type="text"
              name="employerName"
              value={formData.employerName || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Employer name"
            />
          </div>
          
          <div className="form-field-modern full-width">
            <label className="form-label-modern">
              <span className="label-icon">🏢</span>
              Employer Address
            </label>
            <textarea
              name="employerAddress"
              value={formData.employerAddress || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Employer address"
              rows="2"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              <span className="label-icon">📞</span>
              Employer Phone
            </label>
            <input
              type="tel"
              name="employerPhone"
              value={formData.employerPhone || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Employer phone number"
            />
          </div>
        </div>
      </div>

      {/* Visit-Specific Information */}
      <div className="table-card-modern">
        <div className="table-header-modern">
          <h3>5. Visit-Specific Information</h3>
        </div>
        
        <div className="form-grid-modern">
          <div className="form-field-modern full-width">
            <label className="form-label-modern">
              <span className="label-icon">📝</span>
              Reason for Visit (Chief Complaint)
            </label>
            <textarea
              name="reasonForVisit"
              value={formData.reasonForVisit || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Describe symptoms or reason for visit"
              rows="3"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              <span className="label-icon">👨‍⚕️</span>
              Referring Physician
            </label>
            <input
              type="text"
              name="referringPhysician"
              value={formData.referringPhysician || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Referring doctor name"
            />
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              <span className="label-icon">🏥</span>
              Department to Consult
            </label>
            <select
              name="departmentToConsult"
              value={formData.departmentToConsult || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
            >
              <option value="">Select Department</option>
              <option value="general">General Medicine</option>
              <option value="cardiology">Cardiology</option>
              <option value="neurology">Neurology</option>
              <option value="orthopedics">Orthopedics</option>
              <option value="pediatrics">Pediatrics</option>
              <option value="gynecology">Gynecology</option>
              <option value="dermatology">Dermatology</option>
              <option value="ophthalmology">Ophthalmology</option>
              <option value="ent">ENT</option>
              <option value="psychiatry">Psychiatry</option>
            </select>
          </div>
          
          <div className="form-field-modern">
            <label className="form-label-modern">
              <span className="label-icon">👨‍⚕️</span>
              Doctor to Consult
            </label>
            <input
              type="text"
              name="doctorToConsult"
              value={formData.doctorToConsult || ''}
              onChange={handleInputChange}
              disabled={!isEditing}
              className="form-input-modern"
              placeholder="Specific doctor name (if any)"
            />
          </div>
        </div>
      </div>

      {/* Form Actions */}
      {isEditing && (
        <div className="form-actions-modern">
          <button className="btn btn-success" onClick={savePatient}>
            <span className="btn-icon"></span>
            Save Changes
          </button>
          <button className="btn btn-secondary" onClick={cancelEdit}>
            <span className="btn-icon"></span>
            Cancel
          </button>
        </div>
      )}

      {/* Patient History - Modern Card */}
      {patient.id && (
        <div className="table-card-modern">
          <div className="table-header-modern">
            <h3>Patient History</h3>
            <div className="table-stats">
              <span>{patientHistory.length} Records</span>
            </div>
          </div>
          
          {patientHistory.length === 0 ? (
            <div className="empty-state-modern">
              <div className="empty-icon"></div>
              <h3>No History Records</h3>
              <p>Generate reports to see patient history here</p>
            </div>
          ) : (
            <div className="table-container-modern">
              <table className="modern-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Report Type</th>
                    <th>Description</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {patientHistory.map((record, index) => (
                    <tr key={index} className="table-row-modern" style={{ animationDelay: `${index * 0.05}s` }}>
                      <td><span className="date-cell">{record.date}</span></td>
                      <td><span className="patient-id-badge">{record.reportType}</span></td>
                      <td>{record.description}</td>
                      <td>
                        <button 
                          className="action-btn-icon view-btn-icon"
                          onClick={() => {
                            localStorage.setItem('viewReport', JSON.stringify(record));
                            window.location.hash = '#report-preview';
                          }}
                          title="View Report"
                          aria-label="View Report"
                        >
                          <svg className="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                          </svg>
                          <span className="action-tooltip">View</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Template Selection Modal - Modern */}
      {showTemplateSelection && (
        <div className="modal-overlay" onClick={() => setShowTemplateSelection(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Select Report Template</h3>
              <button 
                className="modal-close-btn"
                onClick={() => setShowTemplateSelection(false)}
              >
                ×
              </button>
            </div>
            
            <div className="template-grid-modern">
              {reportTemplates.map((template) => (
                <div
                  key={template.id}
                  className="template-card-modern"
                  onClick={() => handleTemplateSelect(template)}
                >
                  <div className="template-icon-large">
                    {template.id === 'medical_report' && ''}
                    {template.id === 'lab_report' && ''}
                    {template.id === 'discharge_summary' && ''}
                    {template.id === 'progress_report' && ''}
                  </div>
                  <h4 className="template-name-modern">{template.name}</h4>
                  <p className="template-desc-modern">{template.description}</p>
                  <div className="template-fields-count">
                    {template.fields.length} fields
                  </div>
                </div>
              ))}
            </div>
            
            <button 
              className="btn btn-secondary"
              onClick={() => setShowTemplateSelection(false)}
              style={{ marginTop: '1.5rem', width: '100%' }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientProfilePage;
