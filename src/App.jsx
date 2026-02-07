import { useState } from 'react'
import Layout from './components/Layout'
import FileUploader from './components/FileUploader'
import TranslationEditor from './components/TranslationEditor'
import './index.css'
import './App.css'

function App() {
  const [files, setFiles] = useState([])
  const [data, setData] = useState({}) // { key: { file1: val, file2: val } }

  return (
    <Layout>
      <div className="app-container">
        <section className="app-hero">
          <h1 className="app-title">
            <span className="text-gradient">ArbReader</span>
          </h1>
          <p className="app-subtitle">
            The modern way to manage and translate your Flutter ARB files. 
            Upload, edit, and export with ease.
          </p>
        </section>

        {Object.keys(data).length === 0 ? (
           <FileUploader onFilesLoaded={(files, parsedData) => {
             setFiles(files);
             setData(parsedData);
           }} />
        ) : (
          <TranslationEditor 
            initialData={data} 
            files={files} 
            onReset={() => {
              setFiles([]);
              setData({});
            }}
          />
        )}
      </div>
    </Layout>
  )
}

export default App
