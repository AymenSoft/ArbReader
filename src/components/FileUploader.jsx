import { useState } from 'react';
import { Upload, FileCode, AlertCircle } from 'lucide-react';
import { readArbFile } from '../utils/arbParser';
import { clsx } from 'clsx';
import './FileUploader.css';

const FileUploader = ({ onFilesLoaded }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const processFiles = async (fileList) => {
    setLoading(true);
    setError(null);
    const validFiles = Array.from(fileList).filter(f => f.name.endsWith('.arb') || f.name.endsWith('.json'));
    
    if (validFiles.length === 0) {
      setError("Please drop .arb or .json files only.");
      setLoading(false);
      return;
    }

    try {
      const results = await Promise.all(validFiles.map(readArbFile));
      
      const pivotData = {};
      const fileNames = results.map(r => r.name);
      
      results.forEach(({ name, content }) => {
        Object.entries(content).forEach(([key, value]) => {
          if (!pivotData[key]) pivotData[key] = {};
          pivotData[key][name] = value;
        });
      });

      onFilesLoaded(fileNames, pivotData);
    } catch (err) {
      setError("Failed to parse one or more files. Ensure they are valid JSON.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    await processFiles(e.dataTransfer.files);
  };

  const handleInputChange = async (e) => {
    await processFiles(e.target.files);
  };

  return (
    <div className="uploader-container">
      <div 
        className={clsx("uploader-box", isDragging && "dragging")}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input').click()}
      >
        <input 
          type="file" 
          id="file-input" 
          multiple 
          accept=".arb,.json" 
          className="hidden" 
          onChange={handleInputChange}
        />
        
        <div className="uploader-content">
          <div className="uploader-icon-wrapper">
            <Upload className="w-8 h-8 text-[var(--accent-primary)]" />
          </div>
          
          <div>
            <h3 className="text-xl font-semibold mb-2">Upload your ARB files</h3>
            <p className="text-[var(--text-secondary)]">
              Drag & drop multiple files here, or click to select
            </p>
          </div>

          <div className="uploader-formats">
            <span className="uploader-badge">
              <FileCode className="w-3 h-3" /> .arb
            </span>
            <span className="uploader-badge">
              <FileCode className="w-3 h-3" /> .json
            </span>
          </div>
        </div>

        {/* Shine Effect */}
        <div className="uploader-shine"></div>
      </div>

      {error && (
        <div className="uploader-error">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p>{error}</p>
        </div>
      )}
      
      {loading && (
        <div className="uploader-loading">
          Processing files...
        </div>
      )}
    </div>
  );
};

export default FileUploader;
