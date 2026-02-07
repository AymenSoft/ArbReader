import JSZip from 'jszip';
import { saveAs } from 'file-saver';

/**
 * Downloads a single text file.
 * @param {string} filename 
 * @param {string} content 
 */
export const downloadFile = (filename, content) => {
  const blob = new Blob([content], { type: "application/json;charset=utf-8" });
  saveAs(blob, filename);
};

/**
 * Generates and downloads a ZIP file containing multiple ARB files.
 * @param {Object} filesData - Object where keys are filenames and values are content objects
 */
export const downloadZip = async (filesData) => {
  const zip = new JSZip();

  Object.entries(filesData).forEach(([filename, content]) => {
    zip.file(filename, JSON.stringify(content, null, 2));
  });

  const content = await zip.generateAsync({ type: "blob" });
  saveAs(content, "arb_translations.zip");
};
