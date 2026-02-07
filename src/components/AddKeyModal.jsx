import { useState } from 'react';
import { X } from 'lucide-react';
import './AddKeyModal.css';

const AddKeyModal = ({ isOpen, onClose, onSave, languages }) => {
  const [keyName, setKeyName] = useState('');
  const [values, setValues] = useState({});

  if (!isOpen) return null;

  const handleValueChange = (lang, value) => {
    setValues(prev => ({ ...prev, [lang]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!keyName.trim()) {
      alert("Key name is required");
      return;
    }
    
    onSave(keyName, values);
    setKeyName('');
    setValues({});
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Add New Key</h2>
          <button onClick={onClose} className="modal-close">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden">
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Key Name (e.g., welcomeTitle)</label>
              <input 
                type="text" 
                className="form-input" 
                value={keyName}
                onChange={e => setKeyName(e.target.value)}
                placeholder="enter_key_name"
                autoFocus
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-[var(--text-secondary)] border-b border-[var(--glass-border)] pb-2">
                Initial Values
              </h3>
              {languages.map(lang => (
                <div key={lang} className="form-group">
                  <label className="form-label">{lang}</label>
                  <textarea 
                    className="form-textarea"
                    value={values[lang] || ''}
                    onChange={e => handleValueChange(lang, e.target.value)}
                    placeholder={`Translation for ${lang}`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Add Key
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddKeyModal;
