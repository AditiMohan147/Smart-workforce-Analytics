import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { Award, Download, Upload, AlertCircle, CheckCircle, Clock, X, FileText } from 'lucide-react';
import './Certifications.css';

const MOCK_CERTIFICATIONS = [
  {
    id: 1,
    name: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    issueDate: '2023-10-15',
    expiryDate: '2026-10-15',
    status: 'Valid',
    documentUrl: '#'
  },
  {
    id: 2,
    name: 'Certified ScrumMaster (CSM)',
    issuer: 'Scrum Alliance',
    issueDate: '2024-05-20',
    expiryDate: '2026-05-20',
    status: 'Valid',
    documentUrl: '#'
  },
  {
    id: 3,
    name: 'Google Cloud Professional Cloud Architect',
    issuer: 'Google Cloud',
    issueDate: '2022-08-10',
    expiryDate: '2024-08-10',
    status: 'Expired',
    documentUrl: '#'
  },
  {
    id: 4,
    name: 'CompTIA Security+',
    issuer: 'CompTIA',
    issueDate: '2023-09-01',
    expiryDate: '2026-09-01',
    status: 'Valid',
    documentUrl: '#'
  }
];

export const Certifications = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newCert, setNewCert] = useState({ name: '', issuer: '', issueDate: '', expiryDate: '' });

  const getStatusConfig = (status) => {
    switch (status) {
      case 'Valid': return { icon: <CheckCircle size={16} />, color: 'success' };
      case 'Expired': return { icon: <AlertCircle size={16} />, color: 'danger' };
      case 'Expiring Soon': return { icon: <Clock size={16} />, color: 'warning' };
      default: return { icon: <Clock size={16} />, color: 'secondary' };
    }
  };

  const calculateDynamicStatus = (cert) => {
    const today = new Date();
    const expiry = new Date(cert.expiryDate);
    const diffTime = Math.abs(expiry - today);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (expiry < today) return 'Expired';
    if (diffDays <= 90) return 'Expiring Soon'; // Flag within 90 days
    return 'Valid';
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    alert(`Certificate uploaded successfully:\n${newCert.name}`);
    setIsModalOpen(false);
    setNewCert({ name: '', issuer: '', issueDate: '', expiryDate: '' });
  };

  const handleDownload = (certName) => {
    // In a real app, this would trigger a file download from a storage URL
    alert(`Downloading certificate: ${certName}`);
  };

  return (
    <div className="certs-page animate-fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-2xl font-bold text-primary-color m-0">Certifications</h1>
        <p className="text-secondary mt-sm">Track your professional certifications, view expiry dates, and upload new achievements.</p>
      </div>

      <div className="certs-container">
        <Card className="mb-lg">
          <CardHeader 
            title="My Certificates" 
            action={
              <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                <Upload size={16} /> Upload New
              </button>
            } 
          />
          <CardBody>
            <div className="certs-grid">
              {MOCK_CERTIFICATIONS.map(cert => {
                const dynamicStatus = calculateDynamicStatus(cert);
                const { icon, color } = getStatusConfig(dynamicStatus);
                
                return (
                  <div key={cert.id} className="cert-card" style={{ border: '1px solid var(--color-primary)' }}>
                    <div className="cert-header">
                      <div className="cert-icon-wrapper">
                        <Award size={28} />
                      </div>
                      <span className={`cert-status status-${color}`}>
                        {icon} {dynamicStatus}
                      </span>
                    </div>
                    
                    <div className="cert-content">
                      <h3 className="cert-title">{cert.name}</h3>
                      <p className="cert-issuer text-secondary">{cert.issuer}</p>
                    </div>
                    
                    <div className="cert-dates">
                      <div className="date-item">
                        <span className="date-label">Issued</span>
                        <span className="date-value">{cert.issueDate}</span>
                      </div>
                      <div className="date-item">
                        <span className="date-label">Expires</span>
                        <span className={`date-value ${dynamicStatus === 'Expiring Soon' || dynamicStatus === 'Expired' ? `text-${color}` : ''}`}>
                          {cert.expiryDate}
                        </span>
                      </div>
                    </div>
                    
                    <div className="cert-actions">
                      <button className="btn btn-outline w-full" onClick={() => handleDownload(cert.name)}>
                        <Download size={16} /> Download
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardBody>
        </Card>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content upload-modal">
            <div className="modal-header">
              <h2>Upload Certificate</h2>
              <button className="icon-btn" onClick={() => setIsModalOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleUploadSubmit} className="modal-body-plain">
              <div className="grid-2-cols gap-md mb-sm">
                <div className="form-group">
                  <label>Certification Name</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    value={newCert.name} 
                    onChange={e => setNewCert({...newCert, name: e.target.value})} 
                    placeholder="e.g., PMP Certification" 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Issuing Authority</label>
                  <input 
                    type="text" 
                    className="form-control" 
                    value={newCert.issuer} 
                    onChange={e => setNewCert({...newCert, issuer: e.target.value})} 
                    placeholder="e.g., PMI" 
                    required 
                  />
                </div>
              </div>
              
              <div className="grid-2-cols gap-md mb-sm">
                <div className="form-group">
                  <label>Issue Date</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    value={newCert.issueDate} 
                    onChange={e => setNewCert({...newCert, issueDate: e.target.value})} 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input 
                    type="date" 
                    className="form-control" 
                    value={newCert.expiryDate} 
                    onChange={e => setNewCert({...newCert, expiryDate: e.target.value})} 
                    required 
                  />
                </div>
              </div>

              <div className="form-group mb-md">
                <label>Upload Document (PDF, JPG, PNG)</label>
                <div className="file-upload-area">
                  <FileText size={32} className="text-secondary mb-xs" />
                  <p className="m-0 text-sm">Drag and drop file here or click to browse</p>
                  <input type="file" className="file-input-hidden" required />
                </div>
              </div>

              <div className="modal-footer mt-lg">
                <button type="button" className="btn btn-outline" onClick={() => setIsModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Upload</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
