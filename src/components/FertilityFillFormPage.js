import React, { useState, useEffect } from 'react';
import '../styles/FertilityFillForm.css';
import { useToast } from './Toast';

const FertilityFillFormPage = () => {
  const { success, error } = useToast();
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false); // false = Live Preview (Edit Structure OFF), true = Edit Structure ON
  const [formData, setFormData] = useState({
    patientId: '',
    gender: '',
    age: '',
    occupation: '',
    referredBy: '',
    height: '',
    weight: '',
    bmi: '',
    bloodPressure: '',
    pulseRate: '',
    marriedYears: '',
    subfertilityYears: '',
    lmp: '',
    cycleLength: '',
    cyclesPattern: '',
    painInPeriods: '',
    needWithdrawal: '',
    gravida: '',
    para: '',
    livingChild: '',
    ectopic: '',
    typeOfInfertility: '',
    durationOfInfertility: '',
    chiefComplaints: '',
    maleHeight: '',
    maleWeight: '',
    maleBmi: '',
    maleBloodPressure: '',
    malePulseRate: '',
    sexualDysfunction: '',
    erectileProblem: '',
    ejaculateProblem: '',
    others: '',
    // Female Information
    femaleMedicalHistory: [], // Array of { condition, duration, treatment }
    femaleSurgicalHistory: [], // Array of { year, surgery, notesFindings }
    menstrualHistory: [], // Array of { cycleLength, flow, pain, regularity }
    // Male Information  
    maleMedicalHistory: [], // Array of { conditions, duration, treatment }
    maleSurgicalHistory: [], // Array of { year, surgery, notesFindings }
    previousSemenAnalysis: [], // Array of { year, center, volume, concentration, progressiveMotility, morphology }
    basicMedications: [], // Array of { patient, brand, generic, dose, time, frequency, duration }
    recommendedBasicInvestigations: [], // Array of { investigation, female, male }
    // Report Structure
    reportSections: [], // Array of { id, title, fields, visible }
    advice: '',
    nextAppointment: '',
    otherInstructions: ''
  });
  
  const [savedRecords, setSavedRecords] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [showReport, setShowReport] = useState(false);
  const [savedTemplates, setSavedTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [currentRecord, setCurrentRecord] = useState(null);

  // Initialize default report sections
  useEffect(() => {
    const defaultSections = [
      {
        id: 'patient_info',
        title: 'Patient Information',
        visible: true,
        fields: [
          { id: 'patientName', label: 'Patient Name', type: 'text', required: true },
          { id: 'patientId', label: 'Patient ID', type: 'text' },
          { id: 'gender', label: 'Gender', type: 'text' },
          { id: 'age', label: 'Age', type: 'number' },
          { id: 'occupation', label: 'Occupation', type: 'text' },
          { id: 'referredBy', label: 'Referred By', type: 'text' }
        ]
      },
      {
        id: 'female_history',
        title: 'Female Medical History',
        visible: true,
        fields: [
          { id: 'femaleMedicalHistory', label: 'Medical History', type: 'table', columns: ['Condition', 'Duration', 'Treatment'] },
          { id: 'femaleSurgicalHistory', label: 'Surgical History', type: 'table', columns: ['Year', 'Surgery', 'Notes'] },
          { id: 'menstrualHistory', label: 'Menstrual History', type: 'table', columns: ['Cycle Length', 'Flow', 'Pain', 'Regularity'] }
        ]
      },
      {
        id: 'male_history',
        title: 'Male Medical History',
        visible: true,
        fields: [
          { id: 'maleMedicalHistory', label: 'Medical History', type: 'table', columns: ['Conditions', 'Duration', 'Treatment'] },
          { id: 'maleSurgicalHistory', label: 'Surgical History', type: 'table', columns: ['Year', 'Surgery', 'Notes'] },
          { id: 'previousSemenAnalysis', label: 'Previous Semen Analysis', type: 'table', columns: ['Year', 'Center', 'Volume (ml)', 'Concentration (mill/ml)', 'Progressive Motility (%)', 'Morphology (%)'] }
        ]
      },
      {
        id: 'medications',
        title: 'Basic Medications',
        visible: true,
        fields: [
          { id: 'basicMedications', label: 'Medications', type: 'table', columns: ['Patient', 'Brand', 'Generic', 'Dose', 'Time', 'Frequency', 'Duration'] }
        ]
      },
      {
        id: 'investigations',
        title: 'Recommended Basic Investigations',
        visible: true,
        fields: [
          { id: 'recommendedBasicInvestigations', label: 'Investigations', type: 'table', columns: ['Investigation', 'Female', 'Male'] }
        ]
      },
      {
        id: 'clinical_data',
        title: 'Clinical Examination',
        visible: true,
        fields: [
          { id: 'height', label: 'Height', type: 'text' },
          { id: 'weight', label: 'Weight', type: 'text' },
          { id: 'bmi', label: 'BMI', type: 'text' },
          { id: 'bloodPressure', label: 'Blood Pressure', type: 'text' },
          { id: 'pulseRate', label: 'Pulse Rate', type: 'text' }
        ]
      },
      {
        id: 'obstetric',
        title: 'Obstetric History',
        visible: true,
        fields: [
          { id: 'marriedYears', label: 'Married Years', type: 'number' },
          { id: 'subfertilityYears', label: 'Subfertility Years', type: 'number' },
          { id: 'lmp', label: 'LMP', type: 'date' },
          { id: 'cycleLength', label: 'Cycle Length', type: 'number' },
          { id: 'gravida', label: 'Gravida', type: 'number' },
          { id: 'para', label: 'Para', type: 'number' },
          { id: 'livingChild', label: 'Living Child', type: 'number' }
        ]
      },
      {
        id: 'complaints',
        title: 'Chief Complaints',
        visible: true,
        fields: [
          { id: 'chiefComplaints', label: 'Complaints', type: 'textarea' }
        ]
      },
      {
        id: 'advice',
        title: 'Advice & Instructions',
        visible: true,
        fields: [
          { id: 'advice', label: 'Advice', type: 'textarea' },
          { id: 'nextAppointment', label: 'Next Appointment', type: 'text' },
          { id: 'otherInstructions', label: 'Other Instructions', type: 'textarea' }
        ]
      }
    ];

    // Initialize report sections if not already set
    if (!Array.isArray(formData.reportSections) || formData.reportSections.length === 0) {
      setFormData(prev => ({ ...prev, reportSections: defaultSections }));
    }

    // Load patients from localStorage
    const savedPatients = localStorage.getItem('patients');
    if (savedPatients) {
      try {
        setPatients(JSON.parse(savedPatients));
      } catch (error) {
        console.error('Error loading patients:', error);
      }
    }

    // Load saved fertility records
    const savedFertilityRecords = localStorage.getItem('fertilityFillRecords');
    if (savedFertilityRecords) {
      try {
        setSavedRecords(JSON.parse(savedFertilityRecords));
      } catch (error) {
        console.error('Error loading records:', error);
      }
    }

    // Load saved templates from localStorage (from template editor)
    const templates = localStorage.getItem('fertilityTemplates');
    if (templates) {
      try {
        setSavedTemplates(JSON.parse(templates));
      } catch (error) {
        console.error('Error loading templates:', error);
      }
    }

    // Check for patient data from patient profile
    const fertilityPatientData = localStorage.getItem('fertilityPatientData');
    if (fertilityPatientData) {
      try {
        const patientData = JSON.parse(fertilityPatientData);
        // Pre-fill form with patient data
        setFormData(prev => ({
          ...prev,
          patientName: patientData.name || '',
          patientId: patientData.id || '',
          gender: patientData.gender || ''
        }));
        // Set selectedPatient to enable form rendering
        setSelectedPatient(patientData.id || '');
        // Clear the stored patient list and add only this patient
        setPatients([patientData]);
        // Clear stored data after using it
        localStorage.removeItem('fertilityPatientData');
      } catch (error) {
        console.error('Error loading patient data:', error);
      }
    }
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePatientSelect = (patientId) => {
    setSelectedPatient(patientId);
    const patient = patients.find(p => p.id === patientId);
    if (patient) {
      setFormData(prev => ({
        ...prev,
        patientName: patient.name || '',
        patientId: patient.id || '',
        gender: patient.gender || '',
        age: patient.age || '',
        occupation: patient.occupation || '',
        referredBy: patient.referredBy || ''
      }));
    }
  };

  // Report structure management functions
  const toggleSectionVisibility = (sectionId) => {
    setFormData(prev => {
      const sections = Array.isArray(prev.reportSections) ? prev.reportSections : [];
      return {
        ...prev,
        reportSections: sections.map(section => 
          section.id === sectionId ? { ...section, visible: !section.visible } : section
        )
      };
    });
  };

  const addCustomSection = () => {
    const newSection = {
      id: `custom_${Date.now()}`,
      title: 'Custom Section',
      visible: true,
      fields: [
        { id: `field_${Date.now()}`, label: 'Custom Field', type: 'text' }
      ]
    };
    setFormData(prev => {
      const sections = Array.isArray(prev.reportSections) ? prev.reportSections : [];
      return {
        ...prev,
        reportSections: [...sections, newSection]
      };
    });
  };

  const removeSection = (sectionId) => {
    setFormData(prev => {
      const sections = Array.isArray(prev.reportSections) ? prev.reportSections : [];
      return {
        ...prev,
        reportSections: sections.filter(section => section.id !== sectionId)
      };
    });
  };

  const updateSectionField = (sectionId, fieldId, value) => {
    setFormData(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  // Normalize table field columns to [{ id, name }] (template uses columns with id/name, legacy uses string array)
  const getTableColumns = (field) => {
    const raw = field.columns || [];
    if (raw.length === 0) return [{ id: 'col1', name: 'Column 1' }, { id: 'col2', name: 'Column 2' }, { id: 'col3', name: 'Column 3' }];
    return raw.map((col, i) =>
      typeof col === 'string' ? { id: `column${i}`, name: col } : { id: col.id || `column${i}`, name: col.name || `Column ${i + 1}` }
    );
  };

  const getEmptyTableRow = (field) => {
    const columns = getTableColumns(field);
    const row = {};
    columns.forEach(col => { row[col.id] = ''; });
    return row;
  };

  // Sections to use for preview (template or default report sections)
  const getSectionsForPreview = () => {
    const templateSections = selectedTemplate?.sections;
    const formSections = Array.isArray(formData.reportSections) ? formData.reportSections : [];
    return templateSections || formSections || [];
  };

  const addTableRow = (tableName, field = null) => {
    const emptyRow = field && field.type === 'table'
      ? getEmptyTableRow(field)
      : tableName === 'obstetricHistory'
      ? { gravida: '', modeOfConception: '', weeks: '', modeOfDelivery: '', babyOutcome: '', complications: '', comments: '' }
      : tableName === 'ovulationInduction' || tableName === 'iui'
      ? { year: '', drugUsed: '', etTrigger: '', outcome: '' }
      : tableName === 'ivf'
      ? { year: '', center: '', protocol: '', noOfEggsEmbryos: '', outcomeComments: '' }
      : tableName === 'femaleMedicalHistory'
      ? { condition: '', duration: '', treatment: '' }
      : tableName === 'maleMedicalHistory'
      ? { conditions: '', duration: '', treatment: '' }
      : tableName === 'maleSurgicalHistory'
      ? { year: '', surgery: '', notesFindings: '' }
      : tableName === 'previousSemenAnalysis'
      ? { year: '', center: '', volume: '', concentration: '', progressiveMotility: '', morphology: '' }
      : tableName === 'basicMedications'
      ? { patient: '', brand: '', generic: '', dose: '', time: '', frequency: '', duration: '' }
      : tableName === 'recommendedBasicInvestigations'
      ? { investigation: '', female: '', male: '' }
      : { year: '', surgery: '', notesFindings: '' };

    setFormData(prev => ({
      ...prev,
      [tableName]: [...(prev[tableName] || []), emptyRow]
    }));
  };

  const handleTableCellChange = (fieldId, rowIndex, colId, value) => {
    setFormData(prev => {
      const rows = [...(prev[fieldId] || [])];
      if (!rows[rowIndex]) return prev;
      rows[rowIndex] = { ...rows[rowIndex], [colId]: value };
      return { ...prev, [fieldId]: rows };
    });
  };

  const removeTableRow = (tableName, index) => {
    setFormData(prev => ({
      ...prev,
      [tableName]: prev[tableName].filter((_, i) => i !== index)
    }));
  };

  const saveForm = () => {
    if (!selectedPatient) {
      error('Please select a patient');
      return;
    }

    const record = {
      id: 'FERT' + Date.now().toString().slice(-6),
      patientId: selectedPatient,
      patientName: formData.patientName,
      formData: formData,
      templateId: selectedTemplate ? selectedTemplate.id : null,
      templateName: selectedTemplate ? selectedTemplate.name : null,
      createdAt: new Date().toISOString(),
      date: new Date().toLocaleDateString()
    };

    const updatedRecords = [...savedRecords, record];
    localStorage.setItem('fertilityFillRecords', JSON.stringify(updatedRecords));
    setSavedRecords(updatedRecords);

    success('Fertility form saved successfully!');
    setCurrentRecord(record);
    setShowReport(true);
  };

  const loadRecord = (record) => {
    setSelectedPatient(record.patientId);
    setFormData(record.formData);
    setCurrentRecord(record);
  };

  const deleteRecord = (recordId) => {
    if (confirm('Are you sure you want to delete this record?')) {
      const updatedRecords = savedRecords.filter(r => r.id !== recordId);
      localStorage.setItem('fertilityFillRecords', JSON.stringify(updatedRecords));
      setSavedRecords(updatedRecords);
    }
  };

  const printReport = () => {
    const printContent = document.getElementById('report-content');
    if (!printContent) return;
    const printWindow = window.open('', '', 'width=800,height=600');
    
    printWindow.document.write(`
      <html>
        <head>
          <title>Fertility Report - ${currentRecord?.patientName || 'Patient'}</title>
          <style>
            @page { margin: 0.75in; size: A4; }
            body { 
              font-family: 'Segoe UI', Arial, sans-serif; 
              margin: 0; 
              padding: 20px; 
              color: #2c3e50; 
              font-size: 12px;
              line-height: 1.3;
            }
            .report-header-info { 
              text-align: center; 
              margin-bottom: 24px; 
              padding-bottom: 16px; 
              border-bottom: 2px solid #82223f; 
            }
            .report-header-info h1 { margin: 0 0 8px 0; font-size: 18px; font-weight: 700; }
            .report-header-info p { margin: 4px 0; font-size: 11px; color: #495057; }
            .report-section { 
              margin-bottom: 20px; 
              page-break-inside: avoid; 
              break-inside: avoid;
            }
            .report-section h3 { 
              margin: 0 0 12px 0; 
              font-size: 14px; 
              font-weight: 600; 
              background: #f8f9fa; 
              padding: 8px 12px; 
              border-left: 4px solid #82223f; 
              border: 1px solid #dee2e6;
            }
            .report-fields-grid { 
              display: grid; 
              grid-template-columns: repeat(2, 1fr); 
              gap: 8px 16px; 
              margin-bottom: 12px;
            }
            .report-field-row { 
              display: flex; 
              gap: 8px; 
              margin-bottom: 4px; 
              align-items: flex-start;
            }
            .report-field-label { 
              font-weight: 600; 
              color: #495057; 
              min-width: 120px; 
              flex-shrink: 0;
              font-size: 11px;
            }
            .report-field-value { 
              flex: 1; 
              font-size: 11px;
              word-break: break-word;
            }
            .report-field-block.full-width { 
              grid-column: 1 / -1; 
              margin-bottom: 12px; 
            }
            .report-table { 
              width: 100%; 
              border-collapse: collapse; 
              margin-top: 8px; 
              page-break-inside: avoid;
              break-inside: avoid;
              font-size: 10px;
              border: 1px solid #dee2e6;
            }
            .report-table th, .report-table td { 
              border: 1px solid #dee2e6; 
              padding: 6px 8px; 
              text-align: left; 
              font-size: 10px;
              vertical-align: top;
              word-wrap: break-word;
              max-width: 0;
            }
            .report-table th { 
              background: #f8f9fa; 
              font-weight: 600; 
              font-size: 10px;
              white-space: nowrap;
            }
            .report-table td {
              word-break: break-word;
              overflow-wrap: break-word;
            }
            /* Ensure table columns fit properly */
            .report-table {
              table-layout: fixed;
              width: 100%;
            }
            .report-table th:nth-child(1), .report-table td:nth-child(1) { width: 15%; }
            .report-table th:nth-child(2), .report-table td:nth-child(2) { width: 20%; }
            .report-table th:nth-child(3), .report-table td:nth-child(3) { width: 15%; }
            .report-table th:nth-child(4), .report-table td:nth-child(4) { width: 10%; }
            .report-table th:nth-child(5), .report-table td:nth-child(5) { width: 15%; }
            .report-table th:nth-child(6), .report-table td:nth-child(6) { width: 10%; }
            .report-table th:nth-child(7), .report-table td:nth-child(7) { width: 15%; }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
    
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  const renderDynamicField = (field) => {
    const value = formData[field.id] || '';
    
    switch (field.type) {
      case 'table': {
        const tableData = Array.isArray(formData[field.id]) ? formData[field.id] : [];
        const columns = getTableColumns(field);
        return (
          <table className="preview-table">
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col.id}>{col.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableData.map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {columns.map((col) => (
                    <td key={col.id}>{row[col.id] ?? '-'}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        );
      }
      default:
        return (
          <div className="preview-field-value">
            {value || 'Not specified'}
          </div>
        );
    }
  };

  const renderFormField = (field) => {
    const value = formData[field.id] || '';
    
    switch (field.type) {
      case 'text':
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            placeholder={field.placeholder || ''}
            className="form-input"
            required={field.required}
          />
        );
      case 'number':
        return (
          <input
            type="number"
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            placeholder={field.placeholder || ''}
            className="form-input"
            required={field.required}
          />
        );
      case 'email':
        return (
          <input
            type="email"
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            placeholder={field.placeholder || ''}
            className="form-input"
            required={field.required}
          />
        );
      case 'date':
        return (
          <input
            type="date"
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            className="form-input"
            required={field.required}
          />
        );
      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            className="form-select"
            required={field.required}
          >
            <option value="">Select...</option>
            {field.options?.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
        );
      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            placeholder={field.placeholder || ''}
            className="form-textarea"
            required={field.required}
            rows={4}
          />
        );
      case 'checkbox':
        return (
          <input
            type="checkbox"
            checked={value}
            onChange={(e) => handleInputChange(field.id, e.target.checked)}
            required={field.required}
          />
        );
      case 'radio':
        return (
          <div className="radio-group">
            {field.options?.map((option, index) => (
              <label key={index} className="radio-label">
                <input
                  type="radio"
                  name={field.id}
                  value={option}
                  checked={value === option}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  required={field.required}
                />
                {option}
              </label>
            ))}
          </div>
        );
      case 'table': {
        const columns = getTableColumns(field);
        const tableData = Array.isArray(formData[field.id]) ? formData[field.id] : [];
        const rows = tableData.length > 0 ? tableData : [getEmptyTableRow(field)];
        return (
          <div className="fill-form-table-wrapper">
            <table className="fill-form-table">
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th key={col.id}>{col.name}</th>
                  ))}
                  <th className="table-actions-col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {columns.map((col) => (
                      <td key={col.id}>
                        <input
                          type="text"
                          value={row[col.id] ?? ''}
                          onChange={(e) => handleTableCellChange(field.id, rowIndex, col.id, e.target.value)}
                          className="form-input table-cell-input"
                          placeholder={`Enter ${col.name}...`}
                        />
                      </td>
                    ))}
                    <td className="table-actions-cell">
                      <button
                        type="button"
                        className="btn-remove-row"
                        onClick={() => removeTableRow(field.id, rowIndex)}
                        title="Remove row"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="table-toolbar">
              <button
                type="button"
                className="btn-add-row"
                onClick={() => addTableRow(field.id, field)}
              >
                + Add Row
              </button>
            </div>
          </div>
        );
      }
      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            placeholder={field.placeholder || ''}
            className="form-input"
            required={field.required}
          />
        );
    }
  };

  const renderReportField = (field, value) => {
    if (!value || value.toString().trim() === '') return null;
    
    switch (field.type) {
      case 'checkbox':
        return value ? 'Yes' : 'No';
      case 'radio':
        return value;
      default:
        return value;
    }
  };

  const renderReportSection = (section) => {
    return (
      <div key={section.id} className="report-section report-section-print">
        <h3>{section.title}</h3>
        <div className="report-fields-grid">
          {section.fields.map((field) => {
            const value = currentRecord.formData[field.id];
            if (field.type === 'table') {
              const tableData = Array.isArray(value) ? value : [];
              const columns = getTableColumns(field);
              if (tableData.length === 0) return null;
              return (
                <div key={field.id} className="report-field-block full-width">
                  <span className="report-field-label">{field.label}:</span>
                  <table className="report-table">
                    <thead>
                      <tr>
                        {columns.map((col) => (
                          <th key={col.id}>{col.name}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tableData.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                          {columns.map((col) => (
                            <td key={col.id}>{row[col.id] ?? '-'}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            const displayValue = renderReportField(field, value);
            if (!displayValue && displayValue !== 0) return null;
            return (
              <div key={field.id} className="report-field-row">
                <span className="report-field-label">{field.label}:</span>
                <span className="report-field-value">{displayValue}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const getTemplateForRecord = () => {
    // Use the stored template ID to find the exact template
    if (currentRecord.templateId) {
      return savedTemplates.find(template => template.id === currentRecord.templateId);
    }
    
    // Fallback to field matching for older records
    const recordFields = Object.keys(currentRecord.formData);
    
    for (const template of savedTemplates) {
      if (template.sections) {
        const templateFields = [];
        template.sections.forEach(section => {
          section.fields.forEach(field => {
            templateFields.push(field.id);
          });
        });
        
        // Check if most fields match
        const matches = recordFields.filter(field => templateFields.includes(field)).length;
        if (matches > recordFields.length * 0.5) { // If 50%+ fields match
          return template;
        }
      }
    }
    return null;
  };

  const loadTemplate = (template) => {
    // Load template structure from template editor
    if (template.sections) {
      // This is a template from the template editor
      setSelectedTemplate(template);
      
      // Initialize form data with default values based on template structure
      const initialFormData = {};
      
      template.sections.forEach(section => {
        section.fields.forEach(field => {
          if (field.type === 'checkbox') {
            initialFormData[field.id] = false;
          } else if (field.type === 'table') {
            initialFormData[field.id] = [getEmptyTableRow(field)];
          } else {
            initialFormData[field.id] = '';
          }
        });
      });
      
      // Keep existing patient info but update form structure
      setFormData(prev => ({
        patientName: prev.patientName || '',
        patientId: prev.patientId || '',
        gender: prev.gender || '',
        age: prev.age || '',
        occupation: prev.occupation || '',
        referredBy: prev.referredBy || '',
        reportSections: template.sections || [],
        ...initialFormData
      }));
      
      success(`Template "${template.name}" loaded! Form structure updated.`);
    } else {
      // This is old template format (if any)
      setSelectedTemplate(null);
      setFormData(template.formData);
      success(`Template "${template.name}" loaded successfully!`);
    }
  };

  if (showReport && currentRecord) {
    return (
      <div className="fertility-report-container">
        <div className="report-header">
          <h2>Fertility Report</h2>
          <div className="report-actions">
            <button className="btn btn-secondary" onClick={() => setShowReport(false)}>
              ← Back to Form
            </button>
            <button className="btn btn-primary" onClick={printReport}>
              Print Report
            </button>
          </div>
        </div>

        <div className="report-content" id="report-content">
          <div className="report-header-info">
            <h1>ASCAS Fertility and Women's Centre</h1>
            <p>Patient Fertility Report</p>
            <p>Date: {new Date(currentRecord.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'numeric', year: 'numeric' })}</p>
          </div>

          <div className="report-section report-section-print">
            <h3>Patient Information</h3>
            <div className="report-fields-grid">
              <div className="report-field-row">
                <span className="report-field-label">Patient Name:</span>
                <span className="report-field-value">{currentRecord.patientName}</span>
              </div>
              <div className="report-field-row">
                <span className="report-field-label">Patient ID:</span>
                <span className="report-field-value">{currentRecord.patientId}</span>
              </div>
              <div className="report-field-row">
                <span className="report-field-label">Record ID:</span>
                <span className="report-field-value">{currentRecord.id}</span>
              </div>
            </div>
          </div>

          {/* Dynamic report based on template structure */}
          {(() => {
            const matchingTemplate = getTemplateForRecord();
            if (matchingTemplate && matchingTemplate.sections) {
              // Render based on template structure
              return matchingTemplate.sections.map(renderReportSection);
            } else {
              // Render default structure for non-template forms
              return (
                <div className="report-section">
                  <h3>Clinical Data</h3>
                  {Object.entries(currentRecord.formData)
                    .filter(([key, value]) => value && value.toString().trim() !== '')
                    .map(([key, value]) => (
                      <div key={key} className="report-field-row">
                        <span className="report-field-label">{key.replace(/([A-Z])/g, ' $1').replace(/^./, '')}:</span>
                        <span className="report-field-value">{value}</span>
                      </div>
                    ))}
                </div>
              );
            }
          })()}
        </div>
      </div>
    );
  }

  return (
    <div className="fertility-fill-form-container">
      <div className="form-header">
        <h2>ASCAS Fertility and Women's Centre</h2>
        <p>Date: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'numeric', year: 'numeric' })}</p>
        <div className="form-actions">
          <button className="btn btn-secondary" onClick={() => window.location.hash = '#fertility'}>
            Back to Fertility
          </button>
          <button 
            className="btn btn-info" 
            onClick={() => setShowPreview(true)}
            title="Preview Report"
            style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
          >
            <span style={{ marginRight: '5px' }}>Preview</span>
          </button>
          <button className="btn btn-success" onClick={saveForm}>
            Save Form
          </button>
        </div>
      </div>

      {/* Patient Selection */}
      <div className="card">
        <h3>Patient Selection</h3>
        <div className="form-row">
          <div className="form-field">
            <label>Select Patient</label>
            <select
              value={selectedPatient}
              onChange={(e) => handlePatientSelect(e.target.value)}
              className="form-select"
            >
              <option value="">Select a patient...</option>
              {patients.map(patient => (
                <option key={patient.id} value={patient.id}>
                  {patient.name} ({patient.id})
                </option>
              ))}
            </select>
          </div>
          <div className="form-field">
            <label>Load Template</label>
            <select
              onChange={(e) => {
                if (e.target.value) {
                  const template = savedTemplates.find(t => t.id === e.target.value);
                  if (template) {
                    loadTemplate(template);
                  }
                  e.target.value = '';
                }
              }}
              className="form-select"
            >
              <option value="">Select template...</option>
              {savedTemplates.map(template => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {selectedPatient && (
        <form className="fertility-form">
          {selectedTemplate && selectedTemplate.sections ? (
            // Render dynamic form based on selected template - GRID: 2 per row, textarea/table full width
            selectedTemplate.sections.map((section) => (
              <div key={section.id} className="form-section">
                <h3>{section.title}</h3>
                <div className="form-fields-grid">
                  {section.fields.map((field) => (
                    <div key={field.id} className={`form-field ${['table', 'textarea'].includes(field.type) ? 'full-width' : ''}`}>
                      <label>
                        {field.label}
                        {field.required && <span className="required">*</span>}
                      </label>
                      {renderFormField(field)}
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            // Render default ASCAS form when no template is selected
            <>
              {/* Patient Demographics - Grid: 2 per row */}
              <div className="form-section">
                <h3>Patient Demographics</h3>
                <div className="form-fields-grid">
                  <div className="form-field">
                    <label>Patient Name</label>
                    <input
                      type="text"
                      value={formData.patientName}
                      onChange={(e) => handleInputChange('patientName', e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div className="form-field">
                    <label>Patient ID</label>
                    <input
                      type="text"
                      value={formData.patientId}
                      onChange={(e) => handleInputChange('patientId', e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div className="form-field">
                    <label>Gender</label>
                    <select
                      value={formData.gender}
                      onChange={(e) => handleInputChange('gender', e.target.value)}
                      className="form-select"
                    >
                      <option value="">Select...</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label>Age</label>
                    <input
                      type="number"
                      value={formData.age}
                      onChange={(e) => handleInputChange('age', e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div className="form-field">
                    <label>Occupation</label>
                    <input
                      type="text"
                      value={formData.occupation}
                      onChange={(e) => handleInputChange('occupation', e.target.value)}
                      className="form-input"
                    />
                  </div>
                  <div className="form-field">
                    <label>Referred By</label>
                    <input
                      type="text"
                      value={formData.referredBy}
                      onChange={(e) => handleInputChange('referredBy', e.target.value)}
                      className="form-input"
                    />
                  </div>
                </div>
              </div>

              {/* Add more default form sections as needed */}
              <div className="form-section">
                <h3>Basic Information</h3>
                <p>Please select a template to load a specific form structure, or use this default form.</p>
              </div>
            </>
          )}
        </form>
      )}

      {/* Saved Records */}
      {savedRecords.length > 0 && (
        <div className="saved-records-section">
          <h3>Saved Records ({savedRecords.length})</h3>
          <div className="records-list">
            {savedRecords.map((record) => (
              <div key={record.id} className="record-card">
                <div className="record-info">
                  <h4>{record.patientName}</h4>
                  <p>ID: {record.id} | Date: {record.date}</p>
                  {record.templateName && (
                    <p className="template-info">Template: {record.templateName}</p>
                  )}
                </div>
                <div className="record-actions">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => loadRecord(record)}
                  >
                    Load
                  </button>
                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => {
                      setCurrentRecord(record);
                      setShowReport(true);
                    }}
                  >
                    View Report
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteRecord(record.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Preview Modal */}
      {showPreview && (
        <div className="modal-overlay" onClick={() => setShowPreview(false)}>
          <div className="modal-content large-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Report Preview</h3>
              <button 
                className="modal-close-btn"
                onClick={() => setShowPreview(false)}
              >
                ×
              </button>
            </div>
            
            <div className="preview-container">
              <div className="preview-report">
                {/* Report Header */}
                <div className="preview-header">
                  <h2>ASCAS Fertility and Women's Centre</h2>
                  <p>Date: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'numeric', year: 'numeric' })}</p>
                  {isEditMode && (
                    <div className="preview-actions">
                      <button 
                        className="btn btn-secondary btn-sm"
                        onClick={addCustomSection}
                        title="Add Custom Section"
                      >
                        <span>➕</span>
                        Add Section
                      </button>
                    </div>
                  )}
                  <button 
                    className="btn btn-info btn-sm edit-structure-toggle"
                    onClick={() => setIsEditMode(!isEditMode)}
                    title={isEditMode ? "View live report preview (no edits)" : "Edit report structure"}
                  >
                    <span>✏️</span>
                    Edit Structure {isEditMode ? 'ON' : 'OFF'}
                  </button>
                </div>

                {/* Dynamic Report Sections - Live preview updates as data is entered */}
                {getSectionsForPreview().filter(section => section.visible !== false).map((section) => (
                  <div key={section.id} className="preview-section">
                    <div className="section-header">
                      <h3>{section.title}</h3>
                      {isEditMode && (
                        <div className="section-actions">
                          <button 
                            className="btn btn-sm btn-danger"
                            onClick={() => removeSection(section.id)}
                            title="Remove Section"
                          >
                            <span>🗑️</span>
                          </button>
                          <button 
                            className="btn btn-sm btn-primary"
                            onClick={() => toggleSectionVisibility(section.id)}
                            title="Toggle Visibility"
                          >
                            <span>{section.visible ? '👁️' : '👁️'}</span>
                          </button>
                        </div>
                      )}
                    </div>
                    
                    <div className={`section-content preview-fields-grid ${!isEditMode ? 'live-preview-mode' : ''}`}>
                      {section.fields.map((field) => (
                        <div key={field.id} className={`field-container preview-field-cell ${['table', 'textarea'].includes(field.type) ? 'full-width' : ''}`}>
                          {isEditMode && field.type !== 'table' && field.type !== 'medications' ? (
                            <div className="preview-edit-row">
                              <span className="preview-field-label">{field.label}:</span>
                              {field.type === 'textarea' ? (
                                <textarea
                                  value={formData[field.id] ?? ''}
                                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                                  className="field-textarea-edit"
                                  placeholder={`Enter ${field.label}...`}
                                  rows={3}
                                />
                              ) : (
                                <input
                                  type="text"
                                  value={formData[field.id] ?? ''}
                                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                                  className="field-input-edit"
                                  placeholder={`Enter ${field.label}...`}
                                />
                              )}
                            </div>
                          ) : (
                            <div className="preview-field-row">
                              <span className="preview-field-label">{field.label}:</span>
                              <span className="preview-field-value">
                                {renderDynamicField(field)}
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Always show Advice & Instructions */}
                <div className="preview-section">
                  <h3>Advice & Instructions</h3>
                  <div className="preview-field-row">
                    <span className="preview-field-label">Advice:</span>
                    <span className="preview-field-value">
                      {isEditMode ? (
                        <textarea
                          value={formData.advice || ''}
                          onChange={(e) => updateSectionField('advice', 'advice', e.target.value)}
                          className="field-textarea-edit"
                          placeholder="Enter advice..."
                          rows="3"
                        />
                      ) : (
                        formData.advice || 'No advice provided'
                      )}
                    </span>
                  </div>
                  <div className="preview-field-row">
                    <span className="preview-field-label">Next Appointment:</span>
                    <span className="preview-field-value">
                      {isEditMode ? (
                        <input
                          type="text"
                          value={formData.nextAppointment || ''}
                          onChange={(e) => updateSectionField('nextAppointment', 'nextAppointment', e.target.value)}
                          className="field-input-edit"
                          placeholder="Enter appointment date..."
                        />
                      ) : (
                        formData.nextAppointment || 'Not specified'
                      )}
                    </span>
                  </div>
                  <div className="preview-field-row">
                    <span className="preview-field-label">Other Instructions:</span>
                    <span className="preview-field-value">
                      {isEditMode ? (
                        <textarea
                          value={formData.otherInstructions || ''}
                          onChange={(e) => updateSectionField('otherInstructions', 'otherInstructions', e.target.value)}
                          className="field-textarea-edit"
                          placeholder="Enter instructions..."
                          rows="3"
                        />
                      ) : (
                        formData.otherInstructions || 'No instructions provided'
                      )}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="modal-actions">
              <button 
                className="btn btn-primary"
                onClick={() => {
                  window.print();
                  setShowPreview(false);
                }}
              >
                <span>🖨️</span>
                Print Report
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => setShowPreview(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FertilityFillFormPage;
