import { useState } from 'react';
import { X } from 'lucide-react';
import './AddLanguageModal.css';

const AddLanguageModal = ({ isOpen, onClose, onSave, existingFiles }) => {
  const [fileName, setFileName] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const validate = (name) => {
    if (!name.trim()) {
      return "File name is required";
    }
    const finalName = name.endsWith('.arb') || name.endsWith('.json') ? name : `${name}.arb`;
    
    if (existingFiles.includes(finalName)) {
      return "File name already exists";
    }
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validate(fileName);
    if (validationError) {
      setError(validationError);
      return;
    }

    const finalName = fileName.endsWith('.arb') || fileName.endsWith('.json') ? fileName : `${fileName}.arb`;
    onSave(finalName);
    setFileName('');
    setError('');
    onClose();
  };

  const handleChange = (e) => {
    setFileName(e.target.value);
    if (error) setError('');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Add New Language</h2>
          <button onClick={onClose} className="modal-close">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">File Name (e.g., app_fr.arb)</label>
              <input 
                type="text" 
                className="form-input" 
                value={fileName}
                onChange={handleChange}
                placeholder="app_es.arb"
                autoFocus
              />
              {error && <span className="error-text">{error}</span>}
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              This will create a new language column in the editor.
            </p>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Add Language
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddLanguageModal;
