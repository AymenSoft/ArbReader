/**
 * Validates if the content is a valid ARB/JSON object.
 * @param {string} content 
 * @returns {Object|null} Parsed object or null if invalid
 */
export const parseArb = (content) => {
  try {
    const parsed = JSON.parse(content);
    if (typeof parsed !== 'object' || parsed === null) return null;
    return parsed;
  } catch (e) {
    console.error("Invalid JSON", e);
    return null;
  }
};

/**
 * flattens the ARB object to a single level for easier editing if needed, 
 * but for now we assume standard ARB is key-value pairs where values are strings.
 * We will keep the structure simple: { hello: "Hello", @hello: {...} }
 */

/**
 * Reads a file and returns its content as text.
 * @param {File} file 
 * @returns {Promise<{name: string, content: Object}>}
 */
export const readArbFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = parseArb(e.target.result);
      if (content) {
        resolve({ name: file.name, content });
      } else {
        reject(new Error(`Invalid ARB/JSON file: ${file.name}`));
      }
    };
    reader.onerror = (e) => reject(e);
    reader.readAsText(file);
  });
};
