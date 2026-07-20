import React, { useState } from 'react';
import { Card, CardBody } from '../../components/ui/Card';
import { Search, FileText, Code, Upload, Download, Copy, Check, File, X, CheckCircle, Tag, Plus, Trash2 } from 'lucide-react';
import '../KnowledgeSharing.css'; // Reuse the existing CSS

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

export const ManagerKnowledge = () => {
  const [resources, setResources] = useState(() => 
    MOCK_RESOURCES.map(r => ({ ...r, status: 'approved' }))
  );
  const [categories, setCategories] = useState([
    'Architecture', 'React', 'Best Practices', 'Hooks', 'Performance', 'Product', 'Planning', 'Docker', 'Database', 'DevOps'
  ]);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [uploadType, setUploadType] = useState('document');
  const [copiedId, setCopiedId] = useState(null);
  const [newCategory, setNewCategory] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileError, setFileError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    tags: [],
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
    if (formData.tags.length === 0) {
      alert("Please select at least one category.");
      return;
    }
    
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
      tags: formData.tags,
      status: 'pending',
      ...(uploadType === 'document' ? { fileType: selectedFile?.name?.split('.').pop().toUpperCase() || 'PDF', size: fileSizeString } : { language: formData.language, code: formData.code })
    };
    
    setResources([newResource, ...resources]);
    setIsUploadModalOpen(false);
    setFormData({ title: '', tags: [], language: 'javascript', code: '' });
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

  const handleApprove = (id) => {
    setResources(resources.map(r => r.id === id ? { ...r, status: 'approved' } : r));
  };

  const handleReject = (id) => {
    setResources(resources.filter(r => r.id !== id));
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      setCategories([...categories, newCategory.trim()]);
      setNewCategory('');
    }
  };

  const handleDeleteCategory = (cat) => {
    setCategories(categories.filter(c => c !== cat));
    setFormData({ ...formData, tags: formData.tags.filter(t => t !== cat) });
  };

  const handleTagToggle = (tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.includes(tag) ? prev.tags.filter(t => t !== tag) : [...prev.tags, tag]
    }));
  };

  const filteredResources = resources.filter(res => {
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          res.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    let matchesType = false;
    if (filterType === 'pending') {
      matchesType = res.status === 'pending';
    } else {
      matchesType = (filterType === 'all' || res.type === filterType) && res.status === 'approved';
    }
    
    return matchesSearch && matchesType;
  });

  return (
    <div className="knowledge-page animate-fade-in">
      <div className="page-header mb-lg flex-between">
        <div>
          <h1 className="text-2xl font-bold text-primary-color m-0">Knowledge Portal (Manager)</h1>
          <p className="text-secondary mt-sm">Manage categories, review submissions, and share resources.</p>
        </div>
        <div className="header-actions" style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-outline" onClick={() => setIsCategoryModalOpen(true)}>
            <Tag size={16} /> Manage Categories
          </button>
          <button className="btn btn-primary" onClick={() => setIsUploadModalOpen(true)}>
            <Upload size={16} /> Share Resource
          </button>
        </div>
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
        <div className="filter-chips" style={{ display: 'flex', width: '100%', gap: '12px' }}>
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
          <button 
            className={`chip ${filterType === 'pending' ? 'active' : ''}`}
            onClick={() => setFilterType('pending')}
            style={{ marginLeft: 'auto', backgroundColor: filterType === 'pending' ? 'var(--status-warning)' : '', borderColor: filterType === 'pending' ? 'var(--status-warning)' : '', color: filterType === 'pending' ? '#fff' : '' }}
          >
            <CheckCircle size={14} /> Pending Approvals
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
                {resource.status === 'pending' ? (
                  <div style={{ display: 'flex', gap: '8px', width: '100%' }}>
                    <button className="btn btn-outline w-full justify-center text-success" onClick={() => handleApprove(resource.id)} style={{ borderColor: 'var(--status-success)' }}>
                      <Check size={16} /> Approve
                    </button>
                    <button className="btn btn-outline w-full justify-center text-danger" onClick={() => handleReject(resource.id)} style={{ borderColor: 'var(--status-danger)' }}>
                      <X size={16} /> Reject
                    </button>
                  </div>
                ) : resource.type === 'document' ? (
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

            <form onSubmit={handleUploadSubmit} className="modal-body-plain" style={{ padding: '20px' }}>
              <div className="form-group mb-md">
                <label>Title</label>
                <input 
                  type="text" 
                  className="form-control" 
                  value={formData.title} 
                  onChange={e => setFormData({...formData, title: e.target.value})} 
                  placeholder="E.g., Authentication Guidelines" 
                  required 
                />
              </div>
              <div className="form-group mb-md">
                <label>Tags (Select applicable)</label>
                <div className="category-select-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '8px' }}>
                  {categories.map(cat => (
                    <div 
                      key={cat}
                      onClick={() => handleTagToggle(cat)}
                      className={`category-badge ${formData.tags.includes(cat) ? 'selected' : ''}`}
                      style={{
                        padding: '4px 12px',
                        borderRadius: '16px',
                        border: `1px solid ${formData.tags.includes(cat) ? 'var(--color-primary)' : 'var(--border-light)'}`,
                        backgroundColor: formData.tags.includes(cat) ? 'var(--color-primary)' : 'transparent',
                        color: formData.tags.includes(cat) ? '#fff' : 'var(--text-secondary)',
                        fontSize: '0.8rem',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                    >
                      {cat}
                    </div>
                  ))}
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
                      onChange={e => setFormData({...formData, language: e.target.value})}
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
                      rows="6" 
                      value={formData.code} 
                      onChange={e => setFormData({...formData, code: e.target.value})} 
                      placeholder="Paste your code here..." 
                      required 
                    />
                  </div>
                </>
              )}

              <div className="modal-footer mt-lg">
                <button type="button" className="btn btn-outline" onClick={() => setIsUploadModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Share {uploadType === 'document' ? 'Document' : 'Snippet'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isCategoryModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content share-modal">
            <div className="modal-header">
              <h2>Manage Categories</h2>
              <button className="icon-btn" onClick={() => setIsCategoryModalOpen(false)}>
                <X size={24} />
              </button>
            </div>
            
            <div className="modal-body-plain" style={{ padding: '20px' }}>
              <form onSubmit={handleAddCategory} className="form-group mb-lg" style={{ display: 'flex', gap: '8px' }}>
                <input 
                  type="text" 
                  className="form-control" 
                  value={newCategory} 
                  onChange={e => setNewCategory(e.target.value)} 
                  placeholder="New category name" 
                />
                <button type="submit" className="btn btn-primary" disabled={!newCategory.trim()}>
                  <Plus size={16} /> Add
                </button>
              </form>

              <label className="form-label mb-sm block font-bold">Existing Categories</label>
              <div className="categories-list" style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '300px', overflowY: 'auto' }}>
                {categories.map(cat => (
                  <div key={cat} className="category-list-item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', border: '1px solid var(--border-light)', borderRadius: '4px' }}>
                    <span className="font-medium text-sm">{cat}</span>
                    <button className="icon-btn text-danger" onClick={() => handleDeleteCategory(cat)} title="Delete Category">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                {categories.length === 0 && <p className="text-secondary text-sm">No categories available.</p>}
              </div>
            </div>
            
            <div className="modal-footer mt-md">
              <button className="btn btn-primary w-full" onClick={() => setIsCategoryModalOpen(false)}>Done</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
