import React, { useState } from 'react';
import { Card, CardHeader, CardBody } from '../components/ui/Card';
import { MapPin, Calendar, Clock, Monitor, User, Search, CheckCircle, X } from 'lucide-react';
import './SeatInformation.css';

// Mock data for floorplan seats
const MOCK_SEATS = Array.from({ length: 24 }, (_, i) => ({
  id: `A3-${i + 1}`,
  status: i === 4 ? 'mine' : (i % 3 === 0 || i === 7 || i === 14) ? 'occupied' : 'available',
  occupant: i === 4 ? 'You' : (i % 3 === 0 || i === 7 || i === 14) ? 'Colleague' : null
}));

export const SeatInformation = () => {
  const [activeTab, setActiveTab] = useState('my-desk');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [bookingDate, setBookingDate] = useState('');
  
  const [bookingStatus, setBookingStatus] = useState(null); // 'success' or null

  const handleSeatClick = (seat) => {
    if (seat.status === 'available') {
      setSelectedSeat(seat.id === selectedSeat ? null : seat.id);
    }
  };

  const handleBookWorkspace = (e) => {
    e.preventDefault();
    if (!selectedSeat || !bookingDate) return;
    
    // Simulate booking
    setBookingStatus('success');
    setTimeout(() => {
      setBookingStatus(null);
      setSelectedSeat(null);
      setActiveTab('my-desk');
    }, 3000);
  };

  return (
    <div className="seat-page animate-fade-in">
      <div className="page-header mb-xl">
        <h1 className="text-2xl font-bold text-primary-color m-0">Workspace & Seating</h1>
        <p className="text-secondary mt-sm">View your assigned desk, find colleagues, or book a temporary workspace.</p>
      </div>

      <div className="seat-tabs mb-lg">
        <button 
          className={`seat-tab-btn ${activeTab === 'my-desk' ? 'active' : ''}`}
          onClick={() => setActiveTab('my-desk')}
        >
          <User size={18} /> My Assigned Desk
        </button>
        <button 
          className={`seat-tab-btn ${activeTab === 'book' ? 'active' : ''}`}
          onClick={() => setActiveTab('book')}
        >
          <Monitor size={18} /> Book Workspace
        </button>
      </div>

      <div className="seat-content">
        {activeTab === 'my-desk' && (
          <div className="tab-pane-content animate-fade-in">
            <div className="desk-grid">
              <Card className="assigned-desk-card">
                <CardHeader title="Current Assignment" />
                <CardBody className="desk-card-body">
                  <div className="desk-hero">
                    <Monitor size={64} className="text-primary opacity-20 absolute-bg-icon" />
                    <h2 className="desk-number">Desk A3-05</h2>
                    <p className="desk-location text-secondary">
                      <MapPin size={16} /> Building A • Floor 3 • Zone B
                    </p>
                  </div>
                  
                  <div className="desk-amenities mt-lg">
                    <h4 className="text-sm font-bold text-tertiary uppercase mb-sm">Amenities at this desk</h4>
                    <ul className="amenity-list">
                      <li>Dual 27" Monitors</li>
                      <li>Standing Desk Converter</li>
                      <li>Ergonomic Chair</li>
                      <li>Near Window</li>
                    </ul>
                  </div>
                </CardBody>
              </Card>

              <Card className="colleague-search-card">
                <CardHeader title="Find a Colleague" subtitle="Search to see where someone is sitting today" />
                <CardBody>
                  <div className="search-input-wrapper mb-md">
                    <Search size={18} className="search-icon text-secondary" />
                    <input 
                      type="text" 
                      className="form-control pl-xl" 
                      placeholder="e.g., Jane Smith"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  
                  {searchQuery.length > 2 ? (
                    <div className="search-results animate-fade-in">
                      <div className="search-result-item">
                        <div className="avatar bg-brown-light text-primary">JS</div>
                        <div className="result-info">
                          <p className="font-medium m-0">Jane Smith</p>
                          <p className="text-sm text-secondary m-0">Desk B2-12 (Building B, Floor 2)</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="search-empty text-center py-lg text-tertiary">
                      <User size={32} className="mb-sm opacity-50" />
                      <p className="text-sm m-0">Type a name to locate their desk.</p>
                    </div>
                  )}
                </CardBody>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'book' && (
          <div className="tab-pane-content animate-fade-in">
            <Card>
              <CardBody>
                {bookingStatus === 'success' ? (
                  <div className="booking-success text-center py-xl animate-fade-in">
                    <CheckCircle size={64} className="text-success mb-md" />
                    <h2 className="m-0 mb-sm">Workspace Booked Successfully!</h2>
                    <p className="text-secondary">Your reservation for desk {selectedSeat} has been confirmed.</p>
                  </div>
                ) : (
                  <div className="booking-container">
                    <div className="booking-sidebar">
                      <h3 className="mb-md">Reservation Details</h3>
                      <form onSubmit={handleBookWorkspace}>
                        <div className="form-group mb-md">
                          <label>Date</label>
                          <div className="input-with-icon">
                            <Calendar size={16} className="input-icon text-secondary" />
                            <input 
                              type="date" 
                              className="form-control pl-xl" 
                              value={bookingDate}
                              onChange={(e) => setBookingDate(e.target.value)}
                              required
                            />
                          </div>
                        </div>
                        <div className="form-group mb-lg">
                          <label>Location</label>
                          <select className="form-control">
                            <option>Building A - Floor 3</option>
                            <option>Building A - Floor 4</option>
                            <option>Building B - Floor 1</option>
                          </select>
                        </div>

                        <div className="selected-seat-summary mb-lg">
                          <p className="text-sm text-secondary mb-xs">Selected Desk:</p>
                          <h4 className="m-0 font-bold text-primary">
                            {selectedSeat || 'None Selected'}
                          </h4>
                        </div>

                        <button 
                          type="submit" 
                          className="btn btn-primary w-full"
                          disabled={!selectedSeat || !bookingDate}
                        >
                          Confirm Booking
                        </button>
                      </form>
                    </div>

                    <div className="booking-floorplan">
                      <div className="floorplan-header flex-between mb-md">
                        <h4 className="m-0">Floor 3 Layout</h4>
                        <div className="legend">
                          <span className="legend-item"><span className="legend-color available"></span> Available</span>
                          <span className="legend-item"><span className="legend-color occupied"></span> Occupied</span>
                          <span className="legend-item"><span className="legend-color selected"></span> Selected</span>
                        </div>
                      </div>
                      
                      <div className="floorplan-grid">
                        {MOCK_SEATS.map((seat) => (
                          <div 
                            key={seat.id}
                            className={`seat-box status-${seat.status} ${selectedSeat === seat.id ? 'selected' : ''}`}
                            onClick={() => handleSeatClick(seat)}
                            title={seat.occupant ? `Occupied by ${seat.occupant}` : 'Available'}
                          >
                            <Monitor size={20} className="seat-icon" />
                            <span className="seat-id">{seat.id}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardBody>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
