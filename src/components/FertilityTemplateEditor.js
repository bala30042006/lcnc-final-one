import React, { useState, useEffect } from 'react';
import '../styles/FormBuilder.css';
import '../styles/Components.css';
import { useToast } from './Toast';
import DynamicTable from './DynamicTable';
import MedicationsGrid from './MedicationsGrid';

const FertilityTemplateEditor = () => {
  const { success, error } = useToast();
  const [formSections, setFormSections] = useState([]);
  const [selectedSection, setSelectedSection] = useState(null);
  const [selectedField, setSelectedField] = useState(null);
  const [templateName, setTemplateName] = useState('Fertility Form Template');
  const [savedTemplates, setSavedTemplates] = useState([]);
  const [activeTab, setActiveTab] = useState('sections');
  const [showTemplatePreview, setShowTemplatePreview] = useState(false);

  // Default fertility form structure
  const defaultSections = [
    {
      id: 'demographics',
      title: 'Patient Demographics',
      fields: [
        { id: 'patientName', type: 'text', label: 'Patient Name', required: true },
        { id: 'patientId', type: 'text', label: 'Patient ID', required: true },
        { id: 'gender', type: 'select', label: 'Gender', options: ['Male', 'Female', 'Other'], required: true },
        { id: 'age', type: 'number', label: 'Age', required: true },
        { id: 'occupation', type: 'text', label: 'Occupation', required: false },
        { id: 'referredBy', type: 'text', label: 'Referred By', required: false }
      ]
    },
    {
      id: 'femaleGeneral',
      title: 'Female Information - General Measurements',
      fields: [
        { id: 'height', type: 'text', label: 'Height', placeholder: 'cm', required: false },
        { id: 'weight', type: 'text', label: 'Weight', placeholder: 'kg', required: false },
        { id: 'bmi', type: 'text', label: 'BMI', required: false },
        { id: 'bloodPressure', type: 'text', label: 'Blood Pressure', placeholder: '120/80', required: false },
        { id: 'pulseRate', type: 'text', label: 'Pulse Rate', placeholder: 'bpm', required: false },
        { id: 'marriedYears', type: 'number', label: 'Married Years', required: false },
        { id: 'subfertilityYears', type: 'number', label: 'Subfertility Years', required: false }
      ]
    },
    {
      id: 'menstrualHistory',
      title: 'Menstrual History (H/O)',
      fields: [
        { id: 'lmp', type: 'date', label: 'Last Menstrual Period (LMP)', required: false },
        { id: 'cycleLength', type: 'text', label: 'Cycle Length', placeholder: 'days', required: false },
        { id: 'cyclesPattern', type: 'text', label: 'Cycles Pattern', required: false },
        { id: 'painInPeriods', type: 'select', label: 'Pain in Periods', options: ['No', 'Mild', 'Moderate', 'Severe'], required: false },
        { id: 'needWithdrawal', type: 'select', label: 'Need Withdrawal', options: ['No', 'Yes'], required: false }
      ]
    },
    {
      id: 'obstetricHistory',
      title: 'Obstetric History',
      fields: [
        { id: 'gravida', type: 'number', label: 'Gravida (G)', required: false },
        { id: 'para', type: 'number', label: 'Para', required: false },
        { id: 'abortions', type: 'number', label: 'Abortions (A)', required: false },
        { id: 'livingChild', type: 'number', label: 'Living Child', required: false },
        { id: 'ectopic', type: 'number', label: 'Ectopic', required: false }
      ]
    },
    {
      id: 'fertilityHistory',
      title: 'Fertility History',
      fields: [
        { id: 'typeOfInfertility', type: 'select', label: 'Type of Infertility', options: ['Primary', 'Secondary'], required: false },
        { id: 'durationYears', type: 'number', label: 'Duration (Years)', required: false },
        { id: 'durationMonths', type: 'number', label: 'Duration (Months)', required: false },
        { id: 'chiefComplaints', type: 'textarea', label: 'Chief Complaints', required: false }
      ]
    },
    {
      id: 'maleInfo',
      title: 'Male Information',
      fields: [
        { id: 'maleHeight', type: 'text', label: 'Height', placeholder: 'cm', required: false },
        { id: 'maleWeight', type: 'text', label: 'Weight', placeholder: 'kg', required: false },
        { id: 'maleBmi', type: 'text', label: 'BMI', required: false },
        { id: 'maleBloodPressure', type: 'text', label: 'Blood Pressure', placeholder: '120/80', required: false },
        { id: 'malePulseRate', type: 'text', label: 'Pulse Rate', placeholder: 'bpm', required: false },
        { id: 'sexualDysfunction', type: 'select', label: 'Sexual Dysfunction', options: ['No', 'Yes'], required: false },
        { id: 'erectileProblem', type: 'select', label: 'Erectile Problem', options: ['No', 'Yes'], required: false },
        { id: 'ejaculateProblem', type: 'select', label: 'Ejaculate Problem', options: ['No', 'Yes'], required: false },
        { id: 'others', type: 'textarea', label: 'Others', required: false }
      ]
    }
  ];

  // Available field types
  const availableFieldTypes = [
    { type: 'text', label: 'Text Input' },
    { type: 'number', label: 'Number Input' },
    { type: 'email', label: 'Email Input' },
    { type: 'date', label: 'Date Picker' },
    { type: 'select', label: 'Dropdown' },
    { type: 'textarea', label: 'Text Area' },
    { type: 'checkbox', label: 'Checkbox' },
    { type: 'radio', label: 'Radio Button' },
    { type: 'table', label: 'Data Table' },
    { type: 'medications', label: 'Medications Grid' }
  ];

  useEffect(() => {
    // Load saved templates
    const templates = JSON.parse(localStorage.getItem('fertilityTemplates') || '[]');
    setSavedTemplates(templates);

    // Load current template
    const currentTemplate = localStorage.getItem('currentFertilityTemplate');
    if (currentTemplate) {
      try {
        setFormSections(JSON.parse(currentTemplate));
      } catch (error) {
        setFormSections(defaultSections);
      }
    } else {
      setFormSections(defaultSections);
    }
  }, []);

  // Drag and drop handlers
  const handleDragStart = (e, fieldType) => {
    e.dataTransfer.setData('fieldType', JSON.stringify(fieldType));
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e, sectionId) => {
    e.preventDefault();
    e.stopPropagation();
    
    const fieldType = e.dataTransfer.getData('fieldType');
    if (!fieldType) return;
    
    try {
      const parsedFieldType = JSON.parse(fieldType);
      
      const newField = {
        id: 'field_' + Date.now(),
        type: parsedFieldType.type,
        label: parsedFieldType.label,
        required: false,
        placeholder: '',
        ...(parsedFieldType.type === 'select' && { options: ['Option 1', 'Option 2', 'Option 3'] }),
        ...(parsedFieldType.type === 'table' && {
          columns: [
            { id: 'col1', name: 'Column 1', editable: true },
            { id: 'col2', name: 'Column 2', editable: true },
            { id: 'col3', name: 'Column 3', editable: true }
          ],
          rows: [
            { col1: '', col2: '', col3: '' }
          ],
          addRowButton: true,
          removeRowButton: true
        }),
        ...(parsedFieldType.type === 'medications' && { 
          medications: []
        })
      };

      setFormSections(sections =>
        sections.map(section =>
          section.id === sectionId
            ? { ...section, fields: [...section.fields, newField] }
            : section
        )
      );
    } catch (error) {
      console.error('Error parsing field type:', error);
    }
  };

  const handleSectionDragStart = (e, sectionId) => {
    e.dataTransfer.setData('sectionId', sectionId);
  };

  const handleSectionDrop = (e, targetSectionId) => {
    e.preventDefault();
    e.stopPropagation();
    
    const fieldType = e.dataTransfer.getData('fieldType');
    if (fieldType) {
      // This is a field drop, not a section drop
      handleDrop(e, targetSectionId);
      return;
    }
    
    const draggedSectionId = e.dataTransfer.getData('sectionId');
    if (!draggedSectionId || draggedSectionId === targetSectionId) return;
    
    const draggedIndex = formSections.findIndex(s => s.id === draggedSectionId);
    const targetIndex = formSections.findIndex(s => s.id === targetSectionId);
    
    if (draggedIndex === -1 || targetIndex === -1) return;
    
    const newSections = [...formSections];
    const [draggedSection] = newSections.splice(draggedIndex, 1);
    newSections.splice(targetIndex, 0, draggedSection);
    
    setFormSections(newSections);
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.add('drag-over');
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.classList.remove('drag-over');
  };

  const updateField = (sectionId, fieldId, updates) => {
    setFormSections(sections =>
      sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              fields: section.fields.map(field =>
                field.id === fieldId ? { ...field, ...updates } : field
              )
            }
          : section
      )
    );
  };

  const removeField = (sectionId, fieldId) => {
    setFormSections(sections =>
      sections.map(section =>
        section.id === sectionId
          ? {
              ...section,
              fields: section.fields.filter(field => field.id !== fieldId)
            }
          : section
      )
    );
    setSelectedField(null);
  };

  const addSection = () => {
    const newSection = {
      id: 'section_' + Date.now(),
      title: 'New Section',
      fields: []
    };
    setFormSections([...formSections, newSection]);
  };

  const updateSection = (sectionId, updates) => {
    setFormSections(sections =>
      sections.map(section =>
        section.id === sectionId ? { ...section, ...updates } : section
      )
    );
  };

  const removeSection = (sectionId) => {
    setFormSections(sections => sections.filter(section => section.id !== sectionId));
    setSelectedSection(null);
  };

  const saveTemplate = () => {
    const template = {
      id: Date.now().toString(),
      name: templateName,
      sections: formSections,
      createdAt: new Date().toISOString()
    };

    const updatedTemplates = [...savedTemplates, template];
    localStorage.setItem('fertilityTemplates', JSON.stringify(updatedTemplates));
    localStorage.setItem('currentFertilityTemplate', JSON.stringify(formSections));
    setSavedTemplates(updatedTemplates);

    success('Template saved successfully!');
  };

  const loadTemplate = (template) => {
    setFormSections(template.sections);
    setTemplateName(template.name);
    localStorage.setItem('currentFertilityTemplate', JSON.stringify(template.sections));
  };

  const deleteTemplate = (templateId) => {
    if (confirm('Are you sure you want to delete this template?')) {
      const updatedTemplates = savedTemplates.filter(t => t.id !== templateId);
      localStorage.setItem('fertilityTemplates', JSON.stringify(updatedTemplates));
      setSavedTemplates(updatedTemplates);
    }
  };

  const applyTemplate = () => {
    localStorage.setItem('fertilityFormStructure', JSON.stringify(formSections));
    success('Template applied to fertility form!');
    window.location.hash = '#fertility-fill';
  };

  const openTemplatePreview = () => {
    if (formSections.length === 0 || formSections.every(s => !s.fields || s.fields.length === 0)) {
      error('Add at least one section with fields to preview the template.');
      return;
    }
    setShowTemplatePreview(true);
  };

  const renderField = (field) => {
    const fieldStyle = {
      backgroundColor: field.backgroundColor || '#ffffff',
      color: field.textColor || '#000000',
      fontSize: field.fontSize || '14px',
      fontWeight: field.fontWeight || 'normal',
      borderRadius: field.borderRadius || '6px',
      padding: field.padding || '10px',
      marginBottom: field.marginBottom || '12px',
      border: '1px solid #ddd',
      width: '100%'
    };

    switch (field.type) {
      case 'text':
      case 'email':
        return <input className="form-input" type={field.type} placeholder={field.label} style={fieldStyle} />;

      case 'number':
        return <input className="form-input" type="number" placeholder={field.label} style={fieldStyle} />;

      case 'date':
        return <input className="form-input" type="date" style={fieldStyle} />;

      case 'textarea':
        return <textarea className="form-input" placeholder={field.label} style={{...fieldStyle, minHeight: '80px'}} />;

      case 'select':
        return (
          <select className="form-input" style={fieldStyle}>
            <option value="">Select {field.label}</option>
            {field.options?.map((option, index) => (
              <option key={index} value={option}>{option}</option>
            ))}
          </select>
        );

      case 'table': {
        // Support same structure as Create template: columns + rows (with column ids)
        const rawColumns = field.columns || (field.headers || []).map((name, i) => ({ id: `col_${i}`, name: name || `Column ${i + 1}` }));
        const columns = rawColumns.length > 0 ? rawColumns : [
          { id: 'col1', name: 'Column 1' }, { id: 'col2', name: 'Column 2' }, { id: 'col3', name: 'Column 3' }
        ];
        const rows = field.rows || (field.data || []).map(row => {
          const out = {};
          columns.forEach((col, i) => { out[col.id] = row[col.id] ?? row[`col_${i}`] ?? ''; });
          return out;
        });
        return (
          <div className="table-field-preview" style={fieldStyle}>
            <table className="preview-table">
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th key={column.id} style={{ fontSize: '12px', padding: '8px' }}>
                      {column.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {columns.map((column) => (
                      <td key={column.id} style={{ fontSize: '12px', padding: '8px', border: '1px solid #eee' }}>
                        {row[column.id] || ''}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="table-actions" style={{ marginTop: '8px', fontSize: '12px' }}>
              {(field.addRowButton !== false) && <span>+ Add Row</span>}
              {(field.removeRowButton !== false) && <span>- Remove Row</span>}
            </div>
          </div>
        );
      }

      case 'medications':
        return (
          <div className="medications-preview">
            <div className="medications-placeholder">
              <p>Medications Grid Component</p>
              <small>{field.medications?.length || 0} medications</small>
            </div>
          </div>
        );

      default:
        return <div className="field-placeholder">{field.type} field</div>;
    }
  };

  // Render how a field will look in the report (preview modal)
  const renderReportPreviewField = (field) => {
    switch (field.type) {
      case 'table': {
        const rawColumns = field.columns || (field.headers || []).map((name, i) => ({ id: `col_${i}`, name: name || `Column ${i + 1}` }));
        const columns = rawColumns.length > 0 ? rawColumns : [{ id: 'col1', name: 'Column 1' }, { id: 'col2', name: 'Column 2' }, { id: 'col3', name: 'Column 3' }];
        return (
          <div className="report-preview-table-wrap">
            <table className="report-preview-table">
              <thead>
                <tr>
                  {columns.map((col) => (
                    <th key={col.id}>{col.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {columns.map((col) => (
                    <td key={col.id}>—</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        );
      }
      case 'medications':
        return <span className="report-preview-value">(Medications grid)</span>;
      default:
        return <span className="report-preview-value">—</span>;
    }
  };

  return (
    <>
      <div className="lcnc-container">
        {/* HEADER */}
        <div className="page-header">
          <h1>Fertility Form Template Editor</h1>
          <div className="header-actions">
            <button className="back-btn" onClick={() => window.location.hash = '#fertility'}>
              ← Fertility
            </button>
          </div>
        </div>

        {/* MAIN CONTENT - THREE COLUMN LAYOUT */}
        <div className="template-editor-layout">
          {/* LEFT SIDEBAR - FIELDS/TEMPLATES */}
          <div className="template-sidebar">
            {/* Tab Navigation */}
            <div className="sidebar-tabs">
              <button 
                className={`tab-btn ${activeTab === 'fields' ? 'active' : ''}`}
                onClick={() => setActiveTab('fields')}
              >
                Fields
              </button>
              <button 
                className={`tab-btn ${activeTab === 'templates' ? 'active' : ''}`}
                onClick={() => setActiveTab('templates')}
              >
                Templates ({savedTemplates.length})
              </button>
            </div>

            {/* Fields Tab */}
            {activeTab === 'fields' && (
              <div className="fields-list">
                <h4>Available Fields</h4>
                <p>Drag these fields to build your form:</p>
                {availableFieldTypes.map((fieldType, index) => (
                  <div
                    key={index}
                    className="field-item"
                    draggable
                    onDragStart={(e) => handleDragStart(e, fieldType)}
                  >
                    <div className="field-icon">
                      {fieldType.type === 'text' && ''}
                      {fieldType.type === 'date' && ''}
                      {fieldType.type === 'textarea' && ''}
                      {fieldType.type === 'select' && ''}
                      {fieldType.type === 'number' && ''}
                      {fieldType.type === 'email' && ''}
                    </div>
                    <span>{fieldType.label}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Templates Tab */}
            {activeTab === 'templates' && (
              <div className="templates-list">
                <h4>Saved Templates</h4>
                {savedTemplates.length === 0 ? (
                  <p className="no-templates">No saved templates yet</p>
                ) : (
                  savedTemplates.map(template => (
                    <div key={template.id} className="template-card">
                      <div className="template-info">
                        <h5>{template.name}</h5>
                        <p>{template.sections?.length || 0} sections</p>
                        <p>Created: {new Date(template.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="template-actions">
                        <button 
                          className="load-template-btn"
                          onClick={() => loadTemplate(template)}
                        >
                          Load
                        </button>
                        <button 
                          className="delete-template-btn"
                          onClick={() => deleteTemplate(template.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* CENTER - FORM BUILDER */}
          <div className="form-builder-container">
            <div className="form-builder-header">
              <div className="form-title-section">
                <h2>Template Editor</h2>
              </div>
              <div className="form-actions-top">
                <input
                  type="text"
                  value={templateName}
                  onChange={(e) => setTemplateName(e.target.value)}
                  placeholder="Template Name"
                  className="template-name-input"
                />
                <button className="save-template-btn" onClick={saveTemplate}>
                  Save Template
                </button>
                <button className="preview-template-btn apply-template-btn" onClick={openTemplatePreview} title="View how the report template will look">
                  Preview
                </button>
              </div>
            </div>

            {/* Form Sections */}
            <div className="form-sections-container">
              {formSections.length === 0 ? (
                <div className="empty-form-area">
                  <div className="empty-icon"></div>
                  <h3>Start Building Your Template</h3>
                  <p>Drag fields from the left panel to begin creating your template</p>
                </div>
              ) : (
                formSections.map((section, sectionIndex) => (
                  <div key={section.id} className="form-section">
                    <div className="section-header">
                      <h4>{section.title.toUpperCase()}</h4>
                      <button 
                        className="remove-section-btn"
                        onClick={() => removeSection(section.id)}
                      >
                        Remove Section
                      </button>
                    </div>
                    <div 
                      className="section-fields"
                      data-section-id={section.id}
                      onDragOver={handleDragOver}
                      onDragEnter={handleDragEnter}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => {
                        e.currentTarget.classList.remove('drag-over');
                        handleDrop(e, section.id);
                      }}
                    >
                      {section.fields.length === 0 ? (
                        <p className="empty-section">Drag fields here</p>
                      ) : (
                        section.fields.map((field, fieldIndex) => (
                          <div
                            key={field.id}
                            className={`form-field-item ${selectedField?.id === field.id ? 'selected' : ''}`}
                            onClick={() => setSelectedField(field)}
                          >
                            <div className="field-item-header">
                              <div className="field-info">
                                <span className="field-type-badge">{field.type.toUpperCase()}</span>
                                <span className="field-label-text">{field.label.toUpperCase()}</span>
                                {field.required && <span className="required-asterisk">*</span>}
                              </div>
                              <button
                                className="delete-field-btn"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeField(section.id, field.id);
                                }}
                                title="Delete Field"
                              >
                                🗑️
                              </button>
                            </div>
                            <div className="field-preview">
                              {renderField(field)}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                ))
              )}
              
              {/* Add Section Button */}
              <button className="add-section-btn" onClick={addSection}>
                + Add Section
              </button>
            </div>
          </div>

          {/* RIGHT SIDEBAR - FIELD PROPERTIES */}
          <div className="field-properties-sidebar">
            <div className="properties-header">
              <h3>FIELD PROPERTIES</h3>
            </div>
            <div className="properties-content">
              {selectedField ? (
                <div className="properties-form">
                  {/* Basic Properties */}
                  <div className="property-section">
                    <h4 className="property-section-title">Basic Properties</h4>
                    <div className="property-group">
                      <label>Field Label</label>
                      <input
                        type="text"
                        value={selectedField.label}
                        onChange={(e) => {
                          const updated = { ...selectedField, label: e.target.value };
                          setSelectedField(updated);
                          const section = formSections.find(s => s.fields.some(f => f.id === selectedField.id));
                          if (section) {
                            updateField(section.id, selectedField.id, updated);
                          }
                        }}
                        className="property-input"
                      />
                    </div>
                    <div className="property-group">
                      <label>Field Type</label>
                      <select
                        value={selectedField.type}
                        onChange={(e) => {
                          const updated = { ...selectedField, type: e.target.value };
                          setSelectedField(updated);
                          const section = formSections.find(s => s.fields.some(f => f.id === selectedField.id));
                          if (section) {
                            updateField(section.id, selectedField.id, updated);
                          }
                        }}
                        className="property-select"
                      >
                        <option value="text">Text</option>
                        <option value="date">Date</option>
                        <option value="textarea">Textarea</option>
                        <option value="select">Dropdown</option>
                        <option value="number">Number</option>
                        <option value="email">Email</option>
                        <option value="table">Table</option>
                        <option value="medications">Medications</option>
                      </select>
                    </div>
                    <div className="property-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={selectedField.required || false}
                          onChange={(e) => {
                            const updated = { ...selectedField, required: e.target.checked };
                            setSelectedField(updated);
                            const section = formSections.find(s => s.fields.some(f => f.id === selectedField.id));
                            if (section) {
                              updateField(section.id, selectedField.id, updated);
                            }
                          }}
                          className="property-checkbox"
                        />
                        Required Field
                      </label>
                    </div>
                    {selectedField.type === 'table' && (
                      <div className="property-group">
                        <label>Table Columns</label>
                        <div className="table-columns-editor">
                          {(selectedField.columns || []).map((column, index) => (
                            <div key={column.id} className="column-editor">
                              <input
                                type="text"
                                value={column.name}
                                onChange={(e) => {
                                  const section = formSections.find(s => s.fields.some(f => f.id === selectedField.id));
                                  if (!section) return;
                                  const updatedColumns = [...(selectedField.columns || [])];
                                  updatedColumns[index] = { ...updatedColumns[index], name: e.target.value };
                                  const updated = { ...selectedField, columns: updatedColumns };
                                  setSelectedField(updated);
                                  updateField(section.id, selectedField.id, { columns: updatedColumns });
                                }}
                                className="property-input"
                                placeholder={`Column ${index + 1}`}
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const section = formSections.find(s => s.fields.some(f => f.id === selectedField.id));
                                  if (!section) return;
                                  const updatedColumns = (selectedField.columns || []).filter((_, i) => i !== index);
                                  const updated = { ...selectedField, columns: updatedColumns };
                                  setSelectedField(updated);
                                  updateField(section.id, selectedField.id, { columns: updatedColumns });
                                }}
                                className="remove-column-btn"
                              >
                                ×
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => {
                              const section = formSections.find(s => s.fields.some(f => f.id === selectedField.id));
                              if (!section) return;
                              const newColumn = {
                                id: `col${Date.now()}`,
                                name: `Column ${(selectedField.columns || []).length + 1}`,
                                editable: true
                              };
                              const updatedColumns = [...(selectedField.columns || []), newColumn];
                              const updated = { ...selectedField, columns: updatedColumns };
                              setSelectedField(updated);
                              updateField(section.id, selectedField.id, { columns: updatedColumns });
                            }}
                            className="add-column-btn"
                          >
                            + Add Column
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Field Actions */}
                  {selectedField && (
                    <div className="field-actions">
                      <button 
                        className="save-field-btn"
                        onClick={() => {
                          const section = formSections.find(s => s.fields.some(f => f.id === selectedField.id));
                          if (section) {
                            updateField(section.id, selectedField.id, selectedField);
                            success('Field properties updated successfully!');
                          }
                        }}
                      >
                        💾 Save Field
                      </button>
                      <button 
                        className="edit-field-btn"
                        onClick={() => setSelectedField(null)}
                      >
                        ✏️ Edit Another Field
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="no-field-selected">
                  <p>Select a field to edit properties</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Template Preview Modal - view how the report template will look */}
      {showTemplatePreview && (
        <div className="template-preview-overlay" onClick={() => setShowTemplatePreview(false)}>
          <div className="template-preview-modal" onClick={(e) => e.stopPropagation()}>
            <div className="template-preview-header">
              <h3>Report Template Preview</h3>
              <p className="template-preview-subtitle">How &quot;{templateName}&quot; will look when used in the form and report</p>
              <div className="template-preview-actions">
                <button className="btn-preview-close" onClick={() => setShowTemplatePreview(false)}>
                  Close
                </button>
                <button className="btn-apply-from-preview save-template-btn" onClick={() => { setShowTemplatePreview(false); applyTemplate(); }}>
                  Apply to Form
                </button>
              </div>
            </div>
            <div className="template-preview-content">
              <div className="template-preview-report">
                <div className="template-preview-report-header">
                  <h2>ASCAS Fertility and Women&apos;s Centre</h2>
                  <p>Patient Fertility Report (Template Preview)</p>
                  <p className="preview-date">Date: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                </div>
                {formSections.map((section) => (
                  <div key={section.id} className="template-preview-section">
                    <h4>{section.title}</h4>
                    {section.fields && section.fields.length > 0 ? (
                      section.fields.map((field) => (
                        <div key={field.id} className="template-preview-field-row">
                          <span className="template-preview-label">{field.label}{field.required ? ' *' : ''}</span>
                          <span className="template-preview-value-wrap">
                            {renderReportPreviewField(field)}
                          </span>
                        </div>
                      ))
                    ) : (
                      <p className="template-preview-empty">No fields in this section</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FertilityTemplateEditor;
