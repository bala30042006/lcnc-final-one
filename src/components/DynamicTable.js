import React, { useState, useRef } from 'react';
import '../styles/DynamicTable.css';

const DynamicTable = ({ 
  tableData = [], 
  headers = [], 
  onTableChange, 
  editableHeaders = true,
  draggable = true,
  className = '',
  title = 'Dynamic Table'
}) => {
  const [isEditingHeader, setIsEditingHeader] = useState(null);
  const [headerValues, setHeaderValues] = useState(headers);
  const [draggedRow, setDraggedRow] = useState(null);
  const [draggedOverRow, setDraggedOverRow] = useState(null);
  const dragCounter = useRef(0);

  // Handle header edit
  const handleHeaderEdit = (index, value) => {
    const newHeaders = [...headerValues];
    newHeaders[index] = value;
    setHeaderValues(newHeaders);
  };

  const handleHeaderBlur = (index) => {
    setIsEditingHeader(null);
    if (onTableChange) {
      onTableChange({
        headers: headerValues,
        data: tableData
      });
    }
  };

  const handleHeaderKeyPress = (e, index) => {
    if (e.key === 'Enter') {
      handleHeaderBlur(index);
    }
  };

  // Add new row
  const addRow = () => {
    const newRow = {};
    headerValues.forEach((header, index) => {
      newRow[`col_${index}`] = '';
    });
    const newData = [...tableData, newRow];
    if (onTableChange) {
      onTableChange({
        headers: headerValues,
        data: newData
      });
    }
  };

  // Delete row
  const deleteRow = (rowIndex) => {
    const newData = tableData.filter((_, index) => index !== rowIndex);
    if (onTableChange) {
      onTableChange({
        headers: headerValues,
        data: newData
      });
    }
  };

  // Update cell value
  const updateCell = (rowIndex, colIndex, value) => {
    const newData = [...tableData];
    newData[rowIndex][`col_${colIndex}`] = value;
    if (onTableChange) {
      onTableChange({
        headers: headerValues,
        data: newData
      });
    }
  };

  // Drag and drop handlers for rows
  const handleDragStart = (e, rowIndex) => {
    if (!draggable) return;
    setDraggedRow(rowIndex);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', e.target.innerHTML);
  };

  const handleDragEnter = (e, rowIndex) => {
    if (!draggable) return;
    e.preventDefault();
    dragCounter.current++;
    if (draggedRow !== rowIndex) {
      setDraggedOverRow(rowIndex);
    }
  };

  const handleDragLeave = (e) => {
    if (!draggable) return;
    dragCounter.current--;
    if (dragCounter.current === 0) {
      setDraggedOverRow(null);
    }
  };

  const handleDragOver = (e) => {
    if (!draggable) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, dropIndex) => {
    if (!draggable) return;
    e.preventDefault();
    dragCounter.current = 0;
    setDraggedOverRow(null);

    if (draggedRow === null || draggedRow === dropIndex) return;

    const draggedData = tableData[draggedRow];
    const newData = [...tableData];
    newData.splice(draggedRow, 1);
    newData.splice(dropIndex, 0, draggedData);

    if (onTableChange) {
      onTableChange({
        headers: headerValues,
        data: newData
      });
    }

    setDraggedRow(null);
  };

  const handleDragEnd = () => {
    setDraggedRow(null);
    setDraggedOverRow(null);
    dragCounter.current = 0;
  };

  // Add new column
  const addColumn = () => {
    const newHeader = `Column ${headerValues.length + 1}`;
    const newHeaders = [...headerValues, newHeader];
    setHeaderValues(newHeaders);

    const newData = tableData.map(row => ({
      ...row,
      [`col_${headerValues.length}`]: ''
    }));

    if (onTableChange) {
      onTableChange({
        headers: newHeaders,
        data: newData
      });
    }
  };

  // Delete column
  const deleteColumn = (colIndex) => {
    if (headerValues.length <= 1) return;
    
    const newHeaders = headerValues.filter((_, index) => index !== colIndex);
    setHeaderValues(newHeaders);

    const newData = tableData.map(row => {
      const newRow = { ...row };
      delete newRow[`col_${colIndex}`];
      return newRow;
    });

    if (onTableChange) {
      onTableChange({
        headers: newHeaders,
        data: newData
      });
    }
  };

  return (
    <div className={`dynamic-table-container ${className}`}>
      <div className="table-header-controls">
        <h3 className="table-title">{title}</h3>
        <div className="table-actions">
          <button className="btn btn-primary btn-sm" onClick={addRow}>
            + Add Row
          </button>
          <button className="btn btn-secondary btn-sm" onClick={addColumn}>
            + Add Column
          </button>
        </div>
      </div>
      
      <div className="table-wrapper">
        <table className="dynamic-table">
          <thead>
            <tr>
              {headerValues.map((header, index) => (
                <th key={index} className="table-header-cell">
                  <div className="header-content">
                    {editableHeaders ? (
                      isEditingHeader === index ? (
                        <input
                          type="text"
                          value={header}
                          onChange={(e) => handleHeaderEdit(index, e.target.value)}
                          onBlur={() => handleHeaderBlur(index)}
                          onKeyPress={(e) => handleHeaderKeyPress(e, index)}
                          className="header-input"
                          autoFocus
                        />
                      ) : (
                        <span
                          onClick={() => setIsEditingHeader(index)}
                          className="header-text editable"
                        >
                          {header}
                        </span>
                      )
                    ) : (
                      <span className="header-text">{header}</span>
                    )}
                    {headerValues.length > 1 && (
                      <button
                        className="delete-column-btn"
                        onClick={() => deleteColumn(index)}
                        title="Delete column"
                      >
                        ×
                      </button>
                    )}
                  </div>
                </th>
              ))}
              <th className="actions-column">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tableData.length === 0 ? (
              <tr>
                <td colSpan={headerValues.length + 1} className="empty-table-message">
                  <div className="empty-state">
                    <p>No data in table</p>
                    <button className="btn btn-primary" onClick={addRow}>
                      Add First Row
                    </button>
                  </div>
                </td>
              </tr>
            ) : (
              tableData.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className={`table-row ${draggable ? 'draggable' : ''} ${
                    draggedOverRow === rowIndex ? 'drag-over' : ''
                  } ${draggedRow === rowIndex ? 'dragging' : ''}`}
                  draggable={draggable}
                  onDragStart={(e) => handleDragStart(e, rowIndex)}
                  onDragEnter={(e) => handleDragEnter(e, rowIndex)}
                  onDragLeave={handleDragLeave}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, rowIndex)}
                  onDragEnd={handleDragEnd}
                >
                  {headerValues.map((_, colIndex) => (
                    <td key={colIndex} className="table-cell">
                      <input
                        type="text"
                        value={row[`col_${colIndex}`] || ''}
                        onChange={(e) => updateCell(rowIndex, colIndex, e.target.value)}
                        className="cell-input"
                        placeholder="Enter value..."
                      />
                    </td>
                  ))}
                  <td className="actions-column">
                    <button
                      className="delete-row-btn"
                      onClick={() => deleteRow(rowIndex)}
                      title="Delete row"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {draggable && (
        <div className="drag-instructions">
          <small>Drag rows to reorder them</small>
        </div>
      )}
    </div>
  );
};

export default DynamicTable;
