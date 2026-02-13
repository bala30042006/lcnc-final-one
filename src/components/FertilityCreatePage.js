import React, { useState, useEffect } from 'react';
import '../styles/FormBuilder.css';
import { useToast } from './Toast';

// Fertility Create Page - Professional form builder with clean UI
const FertilityCreatePage = () => {
  const { success, error, info } = useToast();
  const [formFields, setFormFields] = useState([]);
  const [selectedField, setSelectedField] = useState(null);
  const [formName, setFormName] = useState('Fertility Form Template');
  const [savedTemplates, setSavedTemplates] = useState([]);
  const [activeTab, setActiveTab] = useState('components');
  const [formSections, setFormSections] = useState([
    { id: 'section-' + Date.now(), title: 'Untitled Section', fields: [] }
  ]);
  const [editingSectionId, setEditingSectionId] = useState(null);
  const [editingSectionTitle, setEditingSectionTitle] = useState('');

  // Available components specific to fertility
  const AVAILABLE_COMPONENTS = [
    { type: "text", label: "Patient Name" },
    { type: "text", label: "Partner Name" },
    { type: "date", label: "Date of Birth" },
    { type: "text", label: "Medical History" },
    { type: "textarea", label: "Symptoms" },
    { type: "textarea", label: "Previous Treatments" },
    { type: "dropdown", label: "Treatment Type" },
    { type: "date", label: "Last Consultation" },
    { type: "text", label: "Doctor Name" },
    { type: "textarea", label: "Notes" },
    { type: "number", label: "Age" },
    { type: "text", label: "Phone Number" },
    { type: "email", label: "Email" },
    { type: "toggle", label: "Emergency Contact" },
    { type: "table", label: "Data Table" },
    { type: "submit", label: "Submit Button" }
  ];

  useEffect(() => {
    // Load saved templates from fertilityTemplates storage
    const templates = JSON.parse(localStorage.getItem('fertilityTemplates') || '[]');
    setSavedTemplates(templates);
    
    // Cleanup auto-scroll on unmount
    return () => {
      stopAutoScroll();
    };
  }, []);

  // Auto-scroll functionality for drag operations
  const [autoScrollInterval, setAutoScrollInterval] = useState(null);

  const startAutoScroll = (direction) => {
    if (autoScrollInterval) return;
    
    const interval = setInterval(() => {
      if (direction === 'up') {
        window.scrollBy(0, -5);
      } else if (direction === 'down') {
        window.scrollBy(0, 5);
      }
    }, 50);
    
    setAutoScrollInterval(interval);
  };

  const stopAutoScroll = () => {
    if (autoScrollInterval) {
      clearInterval(autoScrollInterval);
      setAutoScrollInterval(null);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    
    // Check if we're near the top or bottom of the viewport
    const scrollThreshold = 100;
    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;
    const mouseY = e.clientY;
    
    if (mouseY < scrollThreshold && scrollY > 0) {
      startAutoScroll('up');
    } else if (mouseY > viewportHeight - scrollThreshold) {
      startAutoScroll('down');
    } else {
      stopAutoScroll();
    }
  };

  // When admin starts dragging a component
  const onDragStart = (e, component) => {
    e.dataTransfer.setData("component", JSON.stringify(component));
  };

  // Allow drop
  const onDragOver = handleDragOver;

  // When drag ends, stop auto-scroll
  const onDragEnd = () => {
    stopAutoScroll();
  };

  // When admin drops component into form area
  const onDrop = (e) => {
    e.preventDefault();
    stopAutoScroll();
    const component = JSON.parse(e.dataTransfer.getData("component"));

    const newField = {
      id: Date.now(),
      type: component.type,
      label: component.label,
      title: component.label,
      backgroundColor: '#ffffff',
      textColor: '#000000',
      fontSize: '14px',
      fontWeight: 'normal',
      borderRadius: '6px',
      padding: '10px',
      marginBottom: '12px',
      ...(component.type === 'submit' && {
        buttonText: 'Submit',
        backgroundColor: '#007bff',
        textColor: '#ffffff'
      }),
      ...(component.type === 'dropdown' && {
        options: ['IVF', 'IUI', 'ICSI', 'Medication', 'Monitoring', 'Other']
      })
    };

    // Find the section where the component was dropped
    const dropTarget = e.target.closest('.section-content');
    if (dropTarget) {
      const sectionId = dropTarget.getAttribute('data-section-id');
      if (sectionId) {
        setFormSections(prevSections => 
          prevSections.map(section => {
            if (section.id === sectionId) {
              return {
                ...section,
                fields: [...section.fields, newField]
              };
            }
            return section;
          })
        );
      }
    }
  };

  const addSection = () => {
    setFormSections(prevSections => [
      ...prevSections,
      { id: 'section-' + Date.now(), title: 'New Section', fields: [] }
    ]);
  };

  const removeSection = (sectionId) => {
    setFormSections(prevSections => prevSections.filter(section => section.id !== sectionId));
  };

  const startEditingSection = (sectionId, currentTitle) => {
    setEditingSectionId(sectionId);
    setEditingSectionTitle(currentTitle);
  };

  const saveSectionTitle = () => {
    if (editingSectionId && editingSectionTitle.trim()) {
      setFormSections(prevSections =>
        prevSections.map(section =>
          section.id === editingSectionId
            ? { ...section, title: editingSectionTitle.trim() }
            : section
        )
      );
      setEditingSectionId(null);
      setEditingSectionTitle('');
      success('Section title updated successfully!');
    }
  };

  const cancelEditingSection = () => {
    setEditingSectionId(null);
    setEditingSectionTitle('');
  };

  const handleSectionTitleKeyPress = (e) => {
    if (e.key === 'Enter') {
      saveSectionTitle();
    } else if (e.key === 'Escape') {
      cancelEditingSection();
    }
  };

  const updateSectionTitle = (sectionId, title) => {
    setFormSections(prevSections => 
      prevSections.map(section => 
        section.id === sectionId ? { ...section, title } : section
      )
    );
  };

  const updateField = (fieldId, updates) => {
    // Update only formSections (single source of truth)
    setFormSections(prevSections => 
      prevSections.map(section => ({
        ...section,
        fields: section.fields.map(field => 
          field.id === fieldId ? { ...field, ...updates } : field
        )
      }))
    );
    
    // Update selectedField if it's the one being updated
    if (selectedField && selectedField.id === fieldId) {
      setSelectedField({ ...selectedField, ...updates });
    }
  };

  const loadTemplate = (template) => {
    // Load template sections and fields into form builder
    if (template.sections && template.sections.length > 0) {
      setFormSections(template.sections);
      setFormName(template.name);
      
      // Also update formFields for compatibility
      const allFields = template.sections.flatMap(section => section.fields || []);
      setFormFields(allFields);
      
      success(`Template "${template.name}" loaded successfully!`);
    }
  };

  const saveForm = () => {
    if (formSections.length === 0 || formSections.every(section => section.fields.length === 0)) {
      error('Please add at least one field to the form');
      return;
    }

    // Create template structure
    const template = {
      id: Date.now().toString(),
      name: formName,
      sections: formSections.map(section => ({
        id: section.id,
        title: section.title,
        fields: section.fields.map((field, index) => ({
          id: field.id || `field_${index}`,
          label: field.label,
          type: field.type,
          required: field.required || false,
          placeholder: field.placeholder || '',
          options: field.options || [],
          backgroundColor: field.backgroundColor || '#ffffff',
          textColor: field.textColor || '#000000',
          fontSize: field.fontSize || '14px',
          fontWeight: field.fontWeight || 'normal',
          borderRadius: field.borderRadius || '6px',
          padding: field.padding || '10px',
          marginBottom: field.marginBottom || '12px',
          buttonText: field.buttonText
        }))
      })),
      createdAt: new Date().toISOString()
    };
    
    // Get existing templates from fertilityTemplates storage
    const existingTemplates = JSON.parse(localStorage.getItem('fertilityTemplates') || '[]');
    existingTemplates.push(template);
    
    // Save to fertilityTemplates storage (used by Edit Template page)
    localStorage.setItem('fertilityTemplates', JSON.stringify(existingTemplates));
    
    // Update local state
    setSavedTemplates(existingTemplates);
    
    success(`Template "${formName}" saved successfully!`);
    info('Template is now available in the Templates tab');
  };

  const saveField = () => {
    if (selectedField) {
      updateField(selectedField.id, selectedField);
      success('Field properties updated successfully!');
    }
  };

  const deleteField = (sectionId, fieldId) => {
    setFormSections(prevSections => 
      prevSections.map(section => ({
        ...section,
        fields: section.fields.filter(field => field.id !== fieldId)
      }))
    );
    
    // Clear selected field if it was the deleted one
    if (selectedField && selectedField.id === fieldId) {
      setSelectedField(null);
    }
  };

  // Render field based on type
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
      case "text":
      case "email":
        return <input className="form-input" type={field.type} placeholder={field.label} style={fieldStyle} />;

      case "number":
        return <input className="form-input" type="number" placeholder={field.label} style={fieldStyle} />;

      case "date":
        return <input className="form-input" type="date" style={fieldStyle} />;

      case "textarea":
        return <textarea className="form-input" placeholder={field.label} style={{...fieldStyle, minHeight: '80px'}} />;

      case "dropdown":
        return (
          <select className="form-input" style={fieldStyle}>
            <option value="">Select {field.label}</option>
            {field.options?.map((option, index) => (
              <option key={index} value={option}>{option}</option>
            ))}
          </select>
        );

      case "toggle":
        return (
          <label className="toggle-label" style={fieldStyle}>
            <input type="checkbox" />
            <span>{field.label}</span>
          </label>
        );

      case "submit":
        return (
          <button 
            className="form-submit-btn" 
            style={{
              backgroundColor: field.backgroundColor,
              color: field.textColor,
              fontSize: field.fontSize,
              fontWeight: field.fontWeight,
              borderRadius: field.borderRadius,
              padding: field.padding,
              border: 'none',
              cursor: 'pointer'
            }}
          >
            {field.buttonText}
          </button>
        );

      case "table":
        return (
          <div className="table-field-preview" style={fieldStyle}>
            <table className="preview-table">
              <thead>
                <tr>
                  {field.columns?.map((column, index) => (
                    <th key={column.id} style={{ fontSize: '12px', padding: '8px' }}>
                      {column.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {field.rows?.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {field.columns?.map((column, colIndex) => (
                      <td key={column.id} style={{ fontSize: '12px', padding: '8px', border: '1px solid #eee' }}>
                        {row[column.id] || ''}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="table-actions" style={{ marginTop: '8px', fontSize: '12px' }}>
              {field.addRowButton && <span>+ Add Row</span>}
              {field.removeRowButton && <span>- Remove Row</span>}
            </div>
          </div>
        );

      default:
        return null;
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

            {/* Tab Content */}
            <div className="tab-content">
              {activeTab === 'fields' && (
                <div className="fields-list">
                  <h4>Available Fields</h4>
                  <p>Drag these fields to build your form:</p>
                  {AVAILABLE_COMPONENTS.map((component, index) => (
                    <div
                      key={index}
                      className="field-item"
                      draggable
                      onDragStart={(e) => onDragStart(e, component)}
                      onDragEnd={onDragEnd}
                    >
                      <div className="field-icon">
                        {component.type === 'text' && ''}
                        {component.type === 'date' && ''}
                        {component.type === 'textarea' && ''}
                        {component.type === 'dropdown' && ''}
                        {component.type === 'number' && ''}
                        {component.type === 'email' && ''}
                        {component.type === 'submit' && ''}
                      </div>
                      <span>{component.label}</span>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'templates' && (
                <div className="templates-list">
                  <h4>Saved Templates</h4>
                  <p>Click on a template to load it:</p>
                  {savedTemplates.length === 0 ? (
                    <div className="empty-state">
                      <p>No templates saved yet</p>
                      <p>Create your first template!</p>
                    </div>
                  ) : (
                    savedTemplates.map(template => (
                      <div key={template.id} className="template-item">
                        <div className="template-info">
                          <div className="template-icon"></div>
                          <div className="template-details">
                            <h5>{template.name}</h5>
                            <small>{template.sections?.length || 0} sections</small>
                            <small>Created: {new Date(template.createdAt).toLocaleDateString()}</small>
                          </div>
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
                            onClick={() => {
                              if (confirm(`Delete template "${template.name}"?`)) {
                                const updated = savedTemplates.filter(t => t.id !== template.id);
                                setSavedTemplates(updated);
                                localStorage.setItem('fertilityTemplates', JSON.stringify(updated));
                              }
                            }}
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
          </div>

          {/* MIDDLE COLUMN - FORM BUILDER */}
          <div className="form-builder-main">
            <div className="form-builder-header">
              <input
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="Template Name"
                className="template-name-input"
              />
              <div className="form-actions">
                <button className="save-template-btn" onClick={saveForm}>
                  Save Template
                </button>
                <button className="apply-template-btn">
                  Apply to Form
                </button>
              </div>
            </div>

            {/* Form Sections */}
            <div className="form-sections-container">
              {formSections.length === 0 ? (
                <div className="empty-form-area">
                  <div className="empty-icon"></div>
                  <h3>Start Building Your Form</h3>
                  <p>Drag fields from the left panel to begin creating your template</p>
                </div>
              ) : (
                formSections.map((section, sectionIndex) => (
                  <div key={section.id} className="form-section">
                    <div className="section-header">
                      {editingSectionId === section.id ? (
                        <div className="section-title-editor">
                          <input
                            type="text"
                            value={editingSectionTitle}
                            onChange={(e) => setEditingSectionTitle(e.target.value)}
                            onKeyDown={handleSectionTitleKeyPress}
                            onBlur={saveSectionTitle}
                            className="section-title-input"
                            placeholder="Section title..."
                            autoFocus
                          />
                          <div className="section-editor-actions">
                            <button 
                              className="save-section-title-btn"
                              onClick={saveSectionTitle}
                              title="Save"
                            >
                              ✓
                            </button>
                            <button 
                              className="cancel-section-title-btn"
                              onClick={cancelEditingSection}
                              title="Cancel"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="section-title-display">
                          <h4 
                            onClick={() => startEditingSection(section.id, section.title)}
                            title="Click to edit section title"
                          >
                            {section.title.toUpperCase()}
                          </h4>
                          <div className="section-actions">
                            <button 
                              className="edit-section-btn"
                              onClick={() => startEditingSection(section.id, section.title)}
                              title="Edit Section Title"
                            >
                              ✏️
                            </button>
                            <button 
                              className="remove-section-btn"
                              onClick={() => removeSection(section.id)}
                            >
                              Remove Section
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                    <div 
                      className="section-fields"
                      data-section-id={section.id}
                      onDragOver={onDragOver}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        const component = JSON.parse(e.dataTransfer.getData("component"));
                        const newField = {
                          id: Date.now() + Math.random(), // Ensure unique ID
                          type: component.type,
                          label: component.label,
                          title: component.label,
                          backgroundColor: '#ffffff',
                          textColor: '#000000',
                          fontSize: '14px',
                          fontWeight: 'normal',
                          borderRadius: '6px',
                          padding: '10px',
                          marginBottom: '12px',
                          ...(component.type === 'submit' && {
                            buttonText: 'Submit',
                            backgroundColor: '#007bff',
                            textColor: '#ffffff'
                          }),
                          ...(component.type === 'dropdown' && {
                            options: ['IVF', 'IUI', 'ICSI', 'Medication', 'Monitoring', 'Other']
                          }),
                          ...(component.type === 'table' && {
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
                          })
                        };

                        // Find the section where component was dropped
                        const dropTarget = e.target.closest('.section-fields');
                        if (dropTarget) {
                          const sectionId = dropTarget.getAttribute('data-section-id');
                          if (sectionId) {
                            setFormSections(prevSections => 
                              prevSections.map(section => {
                                if (section.id === sectionId) {
                                  return {
                                    ...section,
                                    fields: [...section.fields, newField]
                                  };
                                }
                                return section;
                              })
                            );
                          }
                        }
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
                                  deleteField(section.id, field.id);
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
                        value={selectedField.label || ''}
                        onChange={(e) => updateField(selectedField.id, { label: e.target.value })}
                        className="property-input"
                      />
                    </div>
                    <div className="property-group">
                      <label>Placeholder</label>
                      <input
                        type="text"
                        value={selectedField.placeholder || ''}
                        onChange={(e) => updateField(selectedField.id, { placeholder: e.target.value })}
                        className="property-input"
                      />
                    </div>
                    <div className="property-group">
                      <label>Field Type</label>
                      <select
                        value={selectedField.type}
                        onChange={(e) => updateField(selectedField.id, { type: e.target.value })}
                        className="property-select"
                      >
                        <option value="text">Text</option>
                        <option value="date">Date</option>
                        <option value="textarea">Textarea</option>
                        <option value="dropdown">Dropdown</option>
                        <option value="number">Number</option>
                        <option value="email">Email</option>
                        <option value="toggle">Toggle</option>
                        <option value="submit">Submit Button</option>
                      </select>
                    </div>
                    <div className="property-group">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={selectedField.required || false}
                          onChange={(e) => updateField(selectedField.id, { required: e.target.checked })}
                          className="property-checkbox"
                        />
                        Required Field
                      </label>
                    </div>
                    {selectedField.type === 'submit' && (
                      <div className="property-group">
                        <label>Button Text</label>
                        <input
                          type="text"
                          value={selectedField.buttonText || 'Submit'}
                          onChange={(e) => updateField(selectedField.id, { buttonText: e.target.value })}
                          className="property-input"
                        />
                      </div>
                    )}
                    {selectedField.type === 'dropdown' && (
                      <div className="property-group">
                        <label>Options (comma-separated)</label>
                        <input
                          type="text"
                          value={selectedField.options ? selectedField.options.join(', ') : ''}
                          onChange={(e) => {
                            const options = e.target.value.split(',').map(opt => opt.trim()).filter(opt => opt);
                            updateField(selectedField.id, { options });
                          }}
                          className="property-input"
                          placeholder="Option 1, Option 2, Option 3"
                        />
                      </div>
                    )}
                    {selectedField.type === 'table' && (
                      <div className="property-group">
                        <label>Table Columns</label>
                        <div className="table-columns-editor">
                          {selectedField.columns?.map((column, index) => (
                            <div key={column.id} className="column-editor">
                              <input
                                type="text"
                                value={column.name}
                                onChange={(e) => {
                                  const updatedColumns = [...selectedField.columns];
                                  updatedColumns[index].name = e.target.value;
                                  updateField(selectedField.id, { columns: updatedColumns });
                                }}
                                className="property-input"
                                placeholder={`Column ${index + 1}`}
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const updatedColumns = selectedField.columns.filter((_, i) => i !== index);
                                  updateField(selectedField.id, { columns: updatedColumns });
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
                              const newColumn = {
                                id: `col${Date.now()}`,
                                name: `Column ${selectedField.columns?.length + 1}`,
                                editable: true
                              };
                              updateField(selectedField.id, { 
                                columns: [...(selectedField.columns || []), newColumn] 
                              });
                            }}
                            className="add-column-btn"
                          >
                            + Add Column
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Styling Properties */}
                  <div className="property-section">
                    <h4 className="property-section-title">Styling</h4>
                    <div className="property-group">
                      <label>Background Color</label>
                      <div className="color-input-wrapper">
                        <input
                          type="color"
                          value={selectedField.backgroundColor || '#ffffff'}
                          onChange={(e) => updateField(selectedField.id, { backgroundColor: e.target.value })}
                          className="property-color-input"
                        />
                        <input
                          type="text"
                          value={selectedField.backgroundColor || '#ffffff'}
                          onChange={(e) => updateField(selectedField.id, { backgroundColor: e.target.value })}
                          className="property-input property-color-text"
                          placeholder="#ffffff"
                        />
                      </div>
                    </div>
                    <div className="property-group">
                      <label>Text Color</label>
                      <div className="color-input-wrapper">
                        <input
                          type="color"
                          value={selectedField.textColor || '#000000'}
                          onChange={(e) => updateField(selectedField.id, { textColor: e.target.value })}
                          className="property-color-input"
                        />
                        <input
                          type="text"
                          value={selectedField.textColor || '#000000'}
                          onChange={(e) => updateField(selectedField.id, { textColor: e.target.value })}
                          className="property-input property-color-text"
                          placeholder="#000000"
                        />
                      </div>
                    </div>
                    <div className="property-group">
                      <label>Font Size</label>
                      <div className="property-input-group">
                        <input
                          type="text"
                          value={selectedField.fontSize || '14px'}
                          onChange={(e) => updateField(selectedField.id, { fontSize: e.target.value })}
                          className="property-input"
                          placeholder="14px"
                        />
                        <select
                          value={selectedField.fontSize || '14px'}
                          onChange={(e) => updateField(selectedField.id, { fontSize: e.target.value })}
                          className="property-select-small"
                        >
                          <option value="12px">12px</option>
                          <option value="14px">14px</option>
                          <option value="16px">16px</option>
                          <option value="18px">18px</option>
                          <option value="20px">20px</option>
                          <option value="24px">24px</option>
                        </select>
                      </div>
                    </div>
                    <div className="property-group">
                      <label>Font Weight</label>
                      <select
                        value={selectedField.fontWeight || 'normal'}
                        onChange={(e) => updateField(selectedField.id, { fontWeight: e.target.value })}
                        className="property-select"
                      >
                        <option value="normal">Normal</option>
                        <option value="bold">Bold</option>
                        <option value="300">Light (300)</option>
                        <option value="400">Regular (400)</option>
                        <option value="500">Medium (500)</option>
                        <option value="600">Semi-Bold (600)</option>
                        <option value="700">Bold (700)</option>
                      </select>
                    </div>
                    <div className="property-group">
                      <label>Border Radius</label>
                      <div className="property-input-group">
                        <input
                          type="text"
                          value={selectedField.borderRadius || '6px'}
                          onChange={(e) => updateField(selectedField.id, { borderRadius: e.target.value })}
                          className="property-input"
                          placeholder="6px"
                        />
                        <select
                          value={selectedField.borderRadius || '6px'}
                          onChange={(e) => updateField(selectedField.id, { borderRadius: e.target.value })}
                          className="property-select-small"
                        >
                          <option value="0px">0px (Square)</option>
                          <option value="4px">4px</option>
                          <option value="6px">6px</option>
                          <option value="8px">8px</option>
                          <option value="12px">12px</option>
                          <option value="16px">16px</option>
                          <option value="50px">50px (Round)</option>
                        </select>
                      </div>
                    </div>
                    <div className="property-group">
                      <label>Padding</label>
                      <input
                        type="text"
                        value={selectedField.padding || '10px'}
                        onChange={(e) => updateField(selectedField.id, { padding: e.target.value })}
                        className="property-input"
                        placeholder="10px"
                      />
                    </div>
                    <div className="property-group">
                      <label>Margin Bottom</label>
                      <input
                        type="text"
                        value={selectedField.marginBottom || '12px'}
                        onChange={(e) => updateField(selectedField.id, { marginBottom: e.target.value })}
                        className="property-input"
                        placeholder="12px"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="no-field-selected">
                  <p>Select a field to edit properties</p>
                </div>
              )}
              
              {/* Field Actions */}
              {selectedField && (
                <div className="field-actions">
                  <button 
                    className="save-field-btn"
                    onClick={saveField}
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
          </div>
        </div>
      </div>
    </>
  );
};

export default FertilityCreatePage;
