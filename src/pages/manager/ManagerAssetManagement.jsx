import React, { useState } from 'react';
import { Monitor, Laptop, Headphones, Server, HardDrive, Smartphone, Search, Filter, History, Box, CornerDownLeft, Plus, X } from 'lucide-react';
import { Timeline, TimelineItem } from '../../components/ui/Timeline';
import './ManagerAssetManagement.css';

// Mock Inventory Data
const initialInventory = [
  { id: 'AST-1001', type: 'Laptop', model: 'MacBook Pro 16" (M3)', status: 'Assigned', assignee: 'Alice Smith', purchaseDate: '2024-01-15' },
  { id: 'AST-1002', type: 'Laptop', model: 'ThinkPad X1 Carbon', status: 'Available', assignee: null, purchaseDate: '2023-11-20' },
  { id: 'AST-1003', type: 'Monitor', model: 'Dell UltraSharp 27"', status: 'Assigned', assignee: 'Bob Johnson', purchaseDate: '2022-05-10' },
  { id: 'AST-1004', type: 'Headphones', model: 'Jabra Evolve2 65', status: 'In Repair', assignee: null, purchaseDate: '2023-08-01' },
  { id: 'AST-1005', type: 'Phone', model: 'iPhone 15 Pro', status: 'Available', assignee: null, purchaseDate: '2024-03-01' },
  { id: 'AST-1006', type: 'Laptop', model: 'MacBook Air (M2)', status: 'Assigned', assignee: 'Diana Evans', purchaseDate: '2023-02-15' },
  { id: 'AST-1007', type: 'Monitor', model: 'LG 34" Ultrawide', status: 'Available', assignee: null, purchaseDate: '2023-10-12' },
];

const mockEmployees = ['Alice Smith', 'Bob Johnson', 'Charlie Davis', 'Diana Evans', 'Ethan Foster', 'John Doe'];

// Mock History
const mockHistoryMap = {
  'AST-1001': [
    { id: 1, title: 'Assigned to Alice Smith', date: 'Jan 20, 2024', description: 'Assigned as primary workstation.' },
    { id: 2, title: 'Purchased', date: 'Jan 15, 2024', description: 'Added to inventory from Apple Business.', isLast: true }
  ],
  'AST-1002': [
    { id: 1, title: 'Returned by Mark Lee', date: 'Mar 10, 2024', description: 'Employee exited company. Asset wiped and marked available.' },
    { id: 2, title: 'Assigned to Mark Lee', date: 'Nov 25, 2023', description: 'Assigned as primary workstation.' },
    { id: 3, title: 'Purchased', date: 'Nov 20, 2023', description: 'Added to inventory.', isLast: true }
  ]
};

const getIconForType = (type) => {
  switch(type) {
    case 'Laptop': return <Laptop size={18} />;
    case 'Monitor': return <Monitor size={18} />;
    case 'Headphones': return <Headphones size={18} />;
    case 'Phone': return <Smartphone size={18} />;
    case 'Server': return <Server size={18} />;
    default: return <HardDrive size={18} />;
  }
};

export const ManagerAssetManagement = () => {
  const [inventory, setInventory] = useState(initialInventory);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Modal states
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [selectedEmployee, setSelectedEmployee] = useState(mockEmployees[0]);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [assetToReturn, setAssetToReturn] = useState(null);

  // Derived state
  const stats = {
    total: inventory.length,
    assigned: inventory.filter(a => a.status === 'Assigned').length,
    available: inventory.filter(a => a.status === 'Available').length,
    repair: inventory.filter(a => a.status === 'In Repair').length
  };

  const filteredInventory = inventory.filter(asset => {
    const matchesSearch = asset.model.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          asset.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (asset.assignee && asset.assignee.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === 'All' || asset.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAssign = (e) => {
    e.preventDefault();
    setInventory(inventory.map(a => 
      a.id === selectedAsset.id ? { ...a, status: 'Assigned', assignee: selectedEmployee } : a
    ));
    setShowAssignModal(false);
  };

  const handleReturnClick = (assetId) => {
    setAssetToReturn(assetId);
    setShowConfirmModal(true);
  };

  const confirmReturn = () => {
    if (assetToReturn) {
      setInventory(inventory.map(a => 
        a.id === assetToReturn ? { ...a, status: 'Available', assignee: null } : a
      ));
      setShowConfirmModal(false);
      setAssetToReturn(null);
    }
  };

  const openHistory = (asset) => {
    setSelectedAsset(asset);
    setShowHistoryModal(true);
  };

  return (
    <div className="manager-assets-page fade-in">
      <div className="page-header mb-xl flex-between">
        <div>
          <h1 className="text-3xl font-bold m-0 text-primary-color">Fleet Asset Management</h1>
          <p className="text-secondary mt-sm m-0">Track, assign, and recover hardware across your team.</p>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="asset-stats-grid mb-xl">
        <div className="stat-card">
          <div className="stat-icon bg-gray text-secondary"><Box size={24} /></div>
          <div>
            <p className="stat-label">Total Assets</p>
            <h2 className="stat-value">{stats.total}</h2>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-success-light text-success"><Laptop size={24} /></div>
          <div>
            <p className="stat-label">Assigned</p>
            <h2 className="stat-value">{stats.assigned}</h2>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-primary-light text-primary"><CornerDownLeft size={24} /></div>
          <div>
            <p className="stat-label">Available</p>
            <h2 className="stat-value">{stats.available}</h2>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="controls-section mb-lg">
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search by ID, Model, or Assignee..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filters">
          <div className="filter-group">
            <Filter size={18} className="filter-icon" />
            <select 
              value={statusFilter} 
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Assigned">Assigned</option>
              <option value="In Repair">In Repair</option>
            </select>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="inventory-table-container">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Asset ID</th>
              <th>Type / Model</th>
              <th>Status</th>
              <th>Assignee</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInventory.map(asset => (
              <tr key={asset.id}>
                <td className="font-bold text-primary-color">{asset.id}</td>
                <td>
                  <div className="flex items-center gap-sm">
                    <div className="text-secondary">{getIconForType(asset.type)}</div>
                    <div>
                      <div className="font-bold">{asset.model}</div>
                      <div className="text-xs text-tertiary">Purchased: {asset.purchaseDate}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`status-badge status-${asset.status.replace(' ', '-').toLowerCase()}`}>
                    {asset.status}
                  </span>
                </td>
                <td>
                  {asset.assignee ? (
                    <span className="font-medium">{asset.assignee}</span>
                  ) : (
                    <span className="text-tertiary italic">Unassigned</span>
                  )}
                </td>
                <td>
                  <div className="flex gap-sm">
                    {asset.status === 'Available' && (
                      <button 
                        className="btn-action primary"
                        onClick={() => { setSelectedAsset(asset); setShowAssignModal(true); }}
                        title="Assign Asset"
                      >
                        <Plus size={16} /> Assign
                      </button>
                    )}
                    {asset.status === 'Assigned' && (
                      <button 
                        className="btn-action warning"
                        onClick={() => handleReturnClick(asset.id)}
                        title="Return Asset"
                      >
                        <CornerDownLeft size={16} /> Return
                      </button>
                    )}
                    <button 
                      className="btn-action secondary"
                      onClick={() => openHistory(asset)}
                      title="View History"
                    >
                      <History size={16} /> History
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredInventory.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-xl text-secondary">
                  No assets found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Assign Modal */}
      {showAssignModal && selectedAsset && (
        <div className="modal-overlay">
          <div className="modal-content asset-modal animate-slide-up">
            <div className="modal-header flex-between mb-lg">
              <h2 className="m-0 text-xl font-bold">Assign Asset</h2>
              <button className="icon-btn" onClick={() => setShowAssignModal(false)}><X size={24} /></button>
            </div>
            
            <div className="asset-summary-box">
              <p className="m-0 text-sm text-secondary mb-xs">Asset to Assign</p>
              <h3 className="m-0 text-md">{selectedAsset.id} - {selectedAsset.model}</h3>
            </div>

            <form onSubmit={handleAssign}>
              <div className="form-group mb-xl">
                <label className="form-label font-bold text-sm mb-xs block">Select Employee</label>
                <select 
                  className="form-control"
                  value={selectedEmployee}
                  onChange={(e) => setSelectedEmployee(e.target.value)}
                  required
                >
                  {mockEmployees.map(emp => (
                    <option key={emp} value={emp}>{emp}</option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-sm">
                <button type="button" className="btn btn-outline" onClick={() => setShowAssignModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Confirm Assignment</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* History Modal */}
      {showHistoryModal && selectedAsset && (
        <div className="modal-overlay">
          <div className="modal-content history-modal animate-slide-up">
            <div className="modal-header flex-between mb-lg border-b pb-md">
              <div>
                <h2 className="m-0 text-xl font-bold">Asset Lifecycle History</h2>
                <p className="m-0 text-sm text-secondary mt-xs">{selectedAsset.id} - {selectedAsset.model}</p>
              </div>
              <button className="icon-btn" onClick={() => setShowHistoryModal(false)}><X size={24} /></button>
            </div>
            
            <div className="history-timeline-container p-md">
              <Timeline>
                {(mockHistoryMap[selectedAsset.id] || [{ id: 1, title: 'Purchased', date: selectedAsset.purchaseDate, description: 'Added to inventory', isLast: true }]).map(item => (
                  <TimelineItem 
                    key={item.id}
                    title={item.title}
                    date={item.date}
                    description={item.description}
                    isLast={item.isLast}
                  />
                ))}
              </Timeline>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Return Modal */}
      {showConfirmModal && (
        <div className="modal-overlay">
          <div className="modal-content confirm-modal animate-slide-up" style={{ maxWidth: '400px', padding: '1.5rem', textAlign: 'center' }}>
            <h2 className="m-0 text-xl font-bold mb-md">Confirm Return</h2>
            <p className="text-secondary mb-xl">Are you sure you want to mark this asset as returned?</p>
            <div className="flex justify-center gap-sm">
              <button className="btn btn-outline" onClick={() => setShowConfirmModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={confirmReturn}>Yes, Return Asset</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
