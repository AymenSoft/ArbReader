import { useState, useMemo, useRef } from 'react';
import { Search, Download, ArrowLeft, Plus, Upload, Key, Trash2, Edit2 } from 'lucide-react';
import { downloadFile, downloadZip } from '../utils/downloadHelper';
import { readArbFile } from '../utils/arbParser';
import AddKeyModal from './AddKeyModal';
import AddLanguageModal from './AddLanguageModal';
import './TranslationEditor.css';

const TranslationEditor = ({ initialData, files, onReset }) => {
  const [data, setData] = useState(initialData);
  const [columns, setColumns] = useState(files);
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddKeyModalOpen, setIsAddKeyModalOpen] = useState(false);
  const [isAddLangModalOpen, setIsAddLangModalOpen] = useState(false);
  const [showUntranslated, setShowUntranslated] = useState(false);
  const fileInputRef = useRef(null);

  const handleValueChange = (key, filename, newValue) => {
    setData(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        [filename]: newValue
      }
    }));
  };

  const handleAddLanguageClick = () => {
    setIsAddLangModalOpen(true);
  };

  const handleSaveLanguage = (fileName) => {
    setColumns(prev => [...prev, fileName]);
    
    // Add empty values for the new language
    setData(prev => {
      const next = { ...prev };
      Object.keys(next).forEach(key => {
        next[key] = {
          ...next[key],
          [fileName]: ""
        };
      });
      return next;
    });
  };

  const handleAddKeyClick = () => {
    setIsAddKeyModalOpen(true);
  };

  const handleSaveKey = (keyName, values) => {
    if (data[keyName]) {
      alert(`Key "${keyName}" already exists!`);
      return;
    }

    setData(prev => ({
      ...prev,
      [keyName]: values
    }));
  };

  const handleDeleteKey = (keyToDelete) => {
    if (!window.confirm(`Are you sure you want to delete the key "${keyToDelete}"?`)) {
      return;
    }

    setData(prev => {
      const next = { ...prev };
      delete next[keyToDelete];
      return next;
    });
  };

  const handleRenameKey = (oldKey) => {
    const newKey = window.prompt(`Rename key "${oldKey}" to:`, oldKey);
    if (!newKey || newKey === oldKey) return;

    if (data[newKey]) {
      alert(`Key "${newKey}" already exists!`);
      return;
    }

    setData(prev => {
      const next = {};
      Object.keys(prev).forEach(k => {
        if (k === oldKey) {
          next[newKey] = prev[oldKey];
        } else {
          next[k] = prev[k];
        }
      });
      return next;
    });
  };

  const handleDeleteLanguage = (fileName) => {
    if (!window.confirm(`Are you sure you want to delete the language "${fileName}"? This will remove all translations for this language.`)) {
      return;
    }
    setColumns(prev => prev.filter(col => col !== fileName));
    setData(prev => {
      const next = { ...prev };
      Object.keys(next).forEach(key => {
        const keyData = { ...next[key] };
        delete keyData[fileName];
        next[key] = keyData;
      });
      return next;
    });
  };

  const handleRenameLanguage = (oldFileName) => {
    const newFileName = window.prompt(`Rename language "${oldFileName}" to:`, oldFileName);
    if (!newFileName || newFileName === oldFileName) return;

    if (columns.includes(newFileName)) {
      alert(`Language "${newFileName}" already exists!`);
      return;
    }

    setColumns(prev => prev.map(col => col === oldFileName ? newFileName : col));
    setData(prev => {
      const next = { ...prev };
      Object.keys(next).forEach(key => {
        const keyData = { ...next[key] };
        keyData[newFileName] = keyData[oldFileName];
        delete keyData[oldFileName];
        next[key] = keyData;
      });
      return next;
    });
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const { name, content } = await readArbFile(file);
      
      if (columns.includes(name)) {
        alert(`File "${name}" already exists!`);
        return;
      }

      setColumns(prev => [...prev, name]);

      setData(prev => {
        const next = { ...prev };
        
        // Add existing keys processing
        Object.keys(next).forEach(key => {
          next[key] = {
            ...next[key],
            [name]: content[key] || ""
          };
        });

        // Add new keys from imported file
        Object.keys(content).forEach(key => {
          if (!next[key]) {
            next[key] = {};
            // Initialize other columns with empty string
            columns.forEach(col => {
              next[key][col] = "";
            });
            // Set value for new column
            next[key][name] = content[key];
          }
        });

        return next;
      });

    } catch (err) {
      console.error(err);
      alert("Failed to import file. Please check if it's a valid ARB/JSON file.");
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const isKeyUntranslated = (keyData) => {
    return columns.some(col => !keyData[col]);
  };

  const filteredKeys = useMemo(() => {
    let keys = Object.keys(data);
    
    if (showUntranslated) {
      keys = keys.filter(key => isKeyUntranslated(data[key]));
    }

    if (!searchTerm) return keys;

    const lowerTerm = searchTerm.toLowerCase();
    return keys.filter(key => {
      if (key.toLowerCase().includes(lowerTerm)) return true;
      return Object.values(data[key]).some(val => 
        String(val).toLowerCase().includes(lowerTerm)
      );
    });
  }, [data, searchTerm, showUntranslated, columns]);

  const stats = useMemo(() => {
    const total = Object.keys(data).length;
    const untranslated = Object.values(data).filter(isKeyUntranslated).length;
    return { total, untranslated };
  }, [data, columns]);

  const getFileContent = (filename) => {
    const fileContent = {};
    Object.keys(data).forEach(key => {
      if (data[key][filename] !== undefined) {
        fileContent[key] = data[key][filename];
      }
    });
    return fileContent;
  };

  const handleDownloadAll = () => {
    const filesData = {};
    columns.forEach(file => {
      filesData[file] = getFileContent(file);
    });
    downloadZip(filesData);
  };

  const handleDownloadSingle = (filename) => {
    const content = getFileContent(filename);
    downloadFile(filename, JSON.stringify(content, null, 2));
  };

  return (
    <div className="container mx-auto max-w-5xl animate-fade-in pb-20">
      {/* Search and Actions Bar */}
      <div className="glass-panel p-4 flex flex-col gap-4 editor-search-bar">
        <div className="flex flex-col md:flex-row gap-4 w-full justify-between items-center">
          <div className="relative w-full md:w-1/2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] w-5 h-5" />
            <input
              type="text"
              placeholder="Search keys or translations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[var(--bg-secondary)] border border-[var(--glass-border)] rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:border-[var(--accent-primary)] transition-colors"
            />
          </div>
          
          <div className="flex items-center gap-4 text-sm w-full md:w-auto justify-between md:justify-end">
             <div className="flex gap-4">
               <div className="flex flex-col items-center">
                 <span className="text-[var(--text-secondary)] text-xs uppercase tracking-wider">Total</span>
                 <span className="font-bold text-lg">{stats.total}</span>
               </div>
               <div className="flex flex-col items-center">
                 <span className="text-[var(--text-secondary)] text-xs uppercase tracking-wider">Untranslated</span>
                 <span className="font-bold text-lg text-amber-500">{stats.untranslated}</span>
               </div>
             </div>

             <div className="h-8 w-px bg-[var(--glass-border)] mx-2"></div>

             <button 
              onClick={() => setShowUntranslated(!showUntranslated)}
              className={`px-3 py-1.5 rounded-lg border transition-colors flex items-center gap-2 text-xs font-medium ${
                showUntranslated 
                  ? 'bg-[var(--accent-primary)] text-white border-[var(--accent-primary)]' 
                  : 'bg-[var(--bg-secondary)] border-[var(--glass-border)] text-white hover:border-[var(--text-secondary)]'
              }`}
             >
               {showUntranslated ? 'Showing Untranslated' : 'Show Untranslated Only'}
             </button>
          </div>
        </div>

        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0 mt-4 md:mt-0">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleImportFile} 
            accept=".arb,.json" 
            className="hidden" 
          />
          <button onClick={handleImportClick} className="btn-secondary whitespace-nowrap text-xs md:text-sm px-3 py-2">
            <Upload className="w-3 h-3 md:w-4 md:h-4" /> Import
          </button>
          <button onClick={handleAddLanguageClick} className="btn-secondary whitespace-nowrap text-xs md:text-sm px-3 py-2">
            <Plus className="w-3 h-3 md:w-4 md:h-4" /> Add Lang
          </button>
          <button onClick={handleAddKeyClick} className="btn-secondary whitespace-nowrap text-xs md:text-sm px-3 py-2">
            <Key className="w-3 h-3 md:w-4 md:h-4" /> Add Key
          </button>
          <button onClick={onReset} className="btn-secondary whitespace-nowrap text-xs md:text-sm px-3 py-2">
            <ArrowLeft className="w-3 h-3 md:w-4 md:h-4" /> Back
          </button>
          <button onClick={handleDownloadAll} className="btn-primary whitespace-nowrap text-xs md:text-sm px-3 py-2">
            <Download className="w-3 h-3 md:w-4 md:h-4" /> Export All
          </button>
        </div>
      </div>

      {/* Existing Languages Table */}
      <div className="glass-panel p-6 mb-8">
        <h3 className="text-xl font-bold mb-4 text-[var(--text-primary)]">Existing Languages</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--glass-border)] text-[var(--text-secondary)]">
                <th className="px-6 py-4 font-medium border-r border-[var(--glass-border)]">Language</th>
                <th className="px-6 py-4 font-medium border-r border-[var(--glass-border)]">Filename</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {columns.map(file => (
                <tr key={file} className="border-b border-[var(--glass-border)] last:border-0 hover:bg-[var(--bg-tertiary)]/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-[var(--accent-primary)] border-r border-[var(--glass-border)]">
                    {file.replace('.arb', '').replace('.json', '')}
                  </td>
                  <td className="px-6 py-4 text-sm text-[var(--text-secondary)] border-r border-[var(--glass-border)]">{file}</td>
                  <td className="px-6 py-4 text-right flex justify-end gap-2">
                    <button 
                      onClick={() => handleRenameLanguage(file)}
                      className="btn-secondary whitespace-nowrap text-xs px-2 py-1.5"
                      title={`Rename ${file}`}
                    >
                      <Edit2 className="w-3.5 h-3.5" /> Rename
                    </button>
                    <button 
                      onClick={() => handleDownloadSingle(file)}
                      className="btn-secondary whitespace-nowrap text-xs px-2 py-1.5"
                      title={`Download ${file}`}
                    >
                      <Download className="w-3.5 h-3.5" /> Download
                    </button>
                    <button 
                      onClick={() => handleDeleteLanguage(file)}
                      className="btn-delete"
                      title={`Delete ${file}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete File
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Editor Grid - Stacked Layout */}
      <div className="editor-grid">
        {filteredKeys.length > 0 ? (
          filteredKeys.map(key => (
            <div key={key} className="editor-card">
              {/* Left Column: Key */}
              <div className="editor-key-section flex flex-row justify-between items-center group">
                <div className="editor-key-label flex-1 mr-2">{key}</div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleRenameKey(key)}
                    className="btn-secondary whitespace-nowrap text-xs px-2 py-1 group-hover:opacity-100"
                    title="Rename key"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span className="text-xs font-medium ml-1.5">Rename</span>
                  </button>
                  <button 
                    onClick={() => handleDeleteKey(key)}
                    className="btn-delete"
                    title="Delete key"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="text-xs font-medium">Delete key</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Stacked Translations */}
              <div className="editor-translations-section">
                {columns.map(file => (
                  <div key={`${key}-${file}`} className="editor-translation-row">
                    <div className="editor-lang-label" title={file}>
                      <span className="truncate">{file.replace('.arb', '').replace('.json', '')}</span>

                    </div>
                    <div className="editor-input-wrapper">
                      <textarea
                        value={data[key][file] || ''}
                        onChange={(e) => handleValueChange(key, file, e.target.value)}
                        className="editor-textarea"
                        placeholder={`Translation for ${file}...`}
                        rows={data[key][file] && data[key][file].length > 60 ? 3 : 1}
                        onInput={(e) => {
                          e.target.style.height = 'auto';
                          e.target.style.height = e.target.scrollHeight + 'px';
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="glass-panel p-10 text-center text-[var(--text-secondary)]">
            No keys found matching "{searchTerm}"
          </div>
        )}
      </div>
      
      <div className="text-center text-xs text-[var(--text-secondary)] mt-8">
        Showing {filteredKeys.length} keys
      </div>

      <AddKeyModal 
        isOpen={isAddKeyModalOpen}
        onClose={() => setIsAddKeyModalOpen(false)}
        onSave={handleSaveKey}
        languages={columns}
      />

      <AddLanguageModal
        isOpen={isAddLangModalOpen}
        onClose={() => setIsAddLangModalOpen(false)}
        onSave={handleSaveLanguage}
        existingFiles={columns}
      />
    </div>
  );
};

export default TranslationEditor;
