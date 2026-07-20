import React, { useState } from 'react';
import { Card, CardBody } from '../components/ui/Card';
import { Search, FileText, Code, Upload, Download, Copy, Check, File, X } from 'lucide-react';
import './KnowledgeSharing.css';

const MOCK_RESOURCES = [
  {
    id: 1,
    type: 'document',
    title: 'Frontend Architecture Guidelines',
    author: 'Sarah Jenkins',
    date: 'Jan 15, 2026',
    tags: ['Architecture', 'React', 'Best Practices'],
    fileType: 'PDF',
    size: '2.4 MB'
  },
  {
    id: 2,
    type: 'snippet',
    title: 'Custom React Hook: useDebounce',
    author: 'John Doe',
    date: 'Feb 02, 2026',
    tags: ['React', 'Hooks', 'Performance'],
    language: 'javascript',
    code: `function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}`
  },
  {
    id: 3,
    type: 'document',
    title: 'Q1 2026 Product Roadmap',
    author: 'Alice Chen',
    date: 'Jan 05, 2026',
    tags: ['Product', 'Planning'],
    fileType: 'DOCX',
    size: '1.1 MB'
  },
  {
    id: 4,
    type: 'snippet',
    title: 'Docker Compose for Local Dev DB',
    author: 'Bob Smith',
    date: 'Mar 10, 2026',
    tags: ['Docker', 'Database', 'DevOps'],
    language: 'yaml',
    code: `version: '3.8'
services:
  postgres:
    image: postgres:14-alpine
    environment:
      POSTGRES_USER: dev
      POSTGRES_PASSWORD: password
      POSTGRES_DB: localdb
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
volumes:
  pgdata:`
  }
];

export const KnowledgeSharing = () => {
  const [resources, setResources] = useState(MOCK_RESOURCES);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadType, setUploadType] = useState('document');
  const [copiedId, setCopiedId] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileError, setFileError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    tags: '',
    language: 'javascript',
    code: ''
  });

  const handleCopy = (id, code) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownload = (title) => {
    alert(`Downloading ${title}...`);
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    if (uploadType === 'document' && !selectedFile) {
      alert("Please select a file to upload.");
      return;
    }
    if (fileError) {
      alert("Please fix the file error before uploading.");
      return;
    }
    
    let fileSizeString = '1.0 MB';
    if (selectedFile) {
      const mbSize = (selectedFile.size / (1024 * 1024)).toFixed(1);
      fileSizeString = `${mbSize} MB`;
    }
    
    const newResource = {
      id: Date.now(),
      type: uploadType,
      title: formData.title,
      author: 'Current User',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
      ...(uploadType === 'document' ? { fileType: selectedFile?.name?.split('.').pop().toUpperCase() || 'PDF', size: fileSizeString } : { language: formData.language, code: formData.code })
    };
    
    setResources([newResource, ...resources]);
    setIsUploadModalOpen(false);
    setFormData({ title: '', tags: '', language: 'javascript', code: '' });
    setSelectedFile(null);
    setFileError('');
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // 350 MB in bytes: 350 * 1024 * 1024 = 367001600
      if (file.size > 367001600) {
        setFileError('File size must be 350MB or less.');
        setSelectedFile(null);
      } else {
        setFileError('');
        setSelectedFile(file);
      }
    }
  };

  const filteredResources = resources.filter(res => {
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          res.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesType = filterType === 'all' || res.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="knowledge-page animate-fade-in">
      <div className="page-header mb-lg flex-between">
        <div>
          <h1 className="text-2xl font-bold text-primary-color m-0">Knowledge Sharing</h1>
          <p className="text-secondary mt-sm">Find documents, share code snippets, and learn from your team.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsUploadModalOpen(true)}>
          <Upload size={16} /> Share Resource
        </button>
      </div>

      <div className="search-bar-container mb-xl">
        <div className="search-input-wrapper">
          <Search size={20} className="search-icon text-secondary" />
          <input
            type="text"
            className="form-control search-input"
            placeholder="Search by title, tag, or topic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-chips">
          <button
            className={`chip ${filterType === 'all' ? 'active' : ''}`}
            onClick={() => setFilterType('all')}
          >
            All
          </button>
          <button
            className={`chip ${filterType === 'document' ? 'active' : ''}`}
            onClick={() => setFilterType('document')}
          >
            <FileText size={14} /> Documents
          </button>
          <button
            className={`chip ${filterType === 'snippet' ? 'active' : ''}`}
            onClick={() => setFilterType('snippet')}
          >
            <Code size={14} /> Snippets
          </button>
        </div>
      </div>

      <div className="resources-grid">
        {filteredResources.map(resource => (
          <Card key={resource.id} className="resource-card">
            <CardBody className="resource-card-body">
              <div className="resource-header">
                <div className="resource-type-icon">
                  {resource.type === 'document' ?
                    <FileText size={24} className="text-primary-color" /> :
                    <Code size={24} className="text-accent" />}
                </div>
                <div className="resource-meta-top">
                  <span className="text-xs text-tertiary">{resource.date}</span>
                </div>
              </div>

              <div className="resource-content">
                <h3 className="resource-title">{resource.title}</h3>
                <p className="resource-author">By {resource.author}</p>
                <div className="resource-tags">
                  {resource.tags.map(tag => (
                    <span key={tag} className="tag-pill">{tag}</span>
                  ))}
                </div>

                {resource.type === 'snippet' && (
                  <div className="code-preview-container">
                    <div className="code-preview-header">
                      <span className="code-language">{resource.language}</span>
                    </div>
                    <pre className="code-block">
                      <code>{resource.code}</code>
                    </pre>
                  </div>
                )}

                {resource.type === 'document' && (
                  <div className="doc-meta-container">
                    <File size={16} /> {resource.fileType} • {resource.size}
                  </div>
                )}
              </div>

              <div className="resource-footer">
                {resource.type === 'document' ? (
                  <button className="btn btn-outline w-full justify-center" onClick={() => handleDownload(resource.title)}>
                    <Download size={16} /> Download
                  </button>
                ) : (
                  <button className="btn btn-outline w-full justify-center" onClick={() => handleCopy(resource.id, resource.code)}>
                    {copiedId === resource.id ? <Check size={16} className="text-success" /> : <Copy size={16} />}
                    {copiedId === resource.id ? 'Copied!' : 'Copy Code'}
                  </button>
                )}
              </div>
            </CardBody>
          </Card>
        ))}
        {filteredResources.length === 0 && (
          <div className="no-results">
            <Search size={48} className="text-tertiary mb-md" />
            <h3>No resources found</h3>
            <p className="text-secondary">Try adjusting your search terms or filters.</p>
          </div>
        )}
      </div>

      {isUploadModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content share-modal">
            <div className="modal-header">
              <h2>Share a Resource</h2>
              <button className="icon-btn" onClick={() => setIsUploadModalOpen(false)}>
                <X size={24} />
              </button>
            </div>

            <div className="upload-type-toggle">
              <button
                className={`toggle-btn ${uploadType === 'document' ? 'active' : ''}`}
                onClick={() => setUploadType('document')}
              >
                <FileText size={18} /> Document
              </button>
              <button
                className={`toggle-btn ${uploadType === 'snippet' ? 'active' : ''}`}
                onClick={() => setUploadType('snippet')}
              >
                <Code size={18} /> Code Snippet
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="modal-body-plain">
              <div className="form-content" style={{ padding: '20px' }}>
                <div className="grid grid-cols-2 gap-md mb-sm">
                  <div className="form-group">
                    <label>Title</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.title}
                      onChange={e => setFormData({ ...formData, title: e.target.value })}
                      placeholder="E.g., Authentication Guidelines"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Tags (comma separated)</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.tags}
                      onChange={e => setFormData({ ...formData, tags: e.target.value })}
                      placeholder="E.g., react, security, frontend"
                    />
                  </div>
                </div>

              {uploadType === 'document' ? (
                <div className="form-group mb-md">
                  <label>Upload File</label>
                  <div className="file-upload-area-small">
                    <Upload size={24} className="text-secondary mb-xs" />
                    {selectedFile ? (
                      <p className="m-0 text-sm font-medium text-success">{selectedFile.name}</p>
                    ) : (
                      <p className="m-0 text-sm">Click to browse or drag file here (Max 350MB)</p>
                    )}
                    <input type="file" className="file-input-hidden" required onChange={handleFileChange} />
                  </div>
                  {fileError && <p className="text-danger text-xs mt-sm">{fileError}</p>}
                </div>
              ) : (
                <>
                  <div className="form-group mb-md">
                    <label>Language</label>
                    <select
                      className="form-control"
                      value={formData.language}
                      onChange={e => setFormData({ ...formData, language: e.target.value })}
                    >
                      <option value="javascript">JavaScript</option>
                      <option value="python">Python</option>
                      <option value="css">CSS</option>
                      <option value="html">HTML</option>
                      <option value="java">Java</option>
                      <option value="yaml">YAML</option>
                      <option value="bash">Bash</option>
                      <option value="go">Go</option>
                    </select>
                  </div>
                  <div className="form-group mb-md">
                    <label>Code Snippet</label>
                    <textarea
                      className="form-control code-textarea"
                      rows="3"
                      value={formData.code}
                      onChange={e => setFormData({ ...formData, code: e.target.value })}
                      placeholder="Paste your code here..."
                      required
                    />
                  </div>
                </>
              )}
              </div>

              <div className="modal-footer mt-lg">
                <button type="button" className="btn btn-outline" onClick={() => setIsUploadModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Share {uploadType === 'document' ? 'Document' : 'Snippet'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
