import React, { useState, useEffect } from 'react';
import './App.css';
import { MapPin, Utensils, Home, Truck, CheckCircle2 } from 'lucide-react';

const MESSES = [
  { id: 'm1', name: 'Annapurna Mess', x: 20, y: 30, price: 80, rating: 4.5 },
  { id: 'm2', name: 'Spicy Route', x: 70, y: 15, price: 100, rating: 4.8 },
  { id: 'm3', name: 'Healthy Tiffin', x: 40, y: 70, price: 120, rating: 4.9 },
  { id: 'm4', name: 'Mama\\'s Kitchen', x: 80, y: 80, price: 70, rating: 4.1 },
  { id: 'm5', name: 'Night Owl Grind', x: 10, y: 90, price: 110, rating: 4.6 }
];

const HOSTELS = [
  { id: 'h1', name: 'Sunshine PG', x: 15, y: 50 },
  { id: 'h2', name: 'Elite Boys Hostel', x: 60, y: 40 },
  { id: 'h3', name: 'Daisy Girls Hostel', x: 85, y: 25 },
  { id: 'h4', name: 'Zenith Living', x: 35, y: 20 },
  { id: 'h5', name: 'Horizon Residency', x: 55, y: 90 }
];

// Helper to calculate distance based on pseudo-coords
const calculateDistance = (p1, p2) => Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));

function App() {
  const [selectedHostel, setSelectedHostel] = useState(HOSTELS[0].id);
  const [selectedMess, setSelectedMess] = useState(MESSES[0].id);
  const [mealType, setMealType] = useState('lunch');
  const [quantity, setQuantity] = useState(1);
  const [orderStatus, setOrderStatus] = useState('idle'); // idle, tracking, delivered
  const [agentPos, setAgentPos] = useState({ x: 0, y: 0 });
  const [eta, setEta] = useState(0);

  const activeMess = MESSES.find(m => m.id === selectedMess);
  const activeHostel = HOSTELS.find(h => h.id === selectedHostel);
  const distance = activeMess && activeHostel ? calculateDistance(activeMess, activeHostel) : 0;
  
  // ETA = roughly distance * 0.4 mins + 10 mins prep time
  const calculatedEta = Math.floor(distance * 0.4 + 10);
  const totalAmount = activeMess ? activeMess.price * quantity : 0;

  const handleSendParcel = () => {
    setOrderStatus('tracking');
    setAgentPos({ x: activeMess.x, y: activeMess.y });
    setEta(calculatedEta);

    // Simulate movement
    const frames = 60;
    const dx = (activeHostel.x - activeMess.x) / frames;
    const dy = (activeHostel.y - activeMess.y) / frames;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      setAgentPos(prev => ({
        x: prev.x + dx,
        y: prev.y + dy
      }));
      setEta(Math.max(1, Math.floor(calculatedEta - (step / frames) * calculatedEta)));

      if (step >= frames) {
        clearInterval(interval);
        setOrderStatus('delivered');
        setEta(0);
        setTimeout(() => setOrderStatus('idle'), 5000);
      }
    }, 100); // 6 seconds total
  };

  return (
    <div className="app-container">
      {/* Configuration Panel */}
      <div className="panel glass-panel">
        <h1>
          <Utensils size={36} color="#ff6a00" />
          Sisso 
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>MVP Web Simulator for Tiffin Delivery</p>
        
        <div className="form-group">
          <label><Home size={14} className="inline-icon" /> My Location (Hostel/PG)</label>
          <select 
            value={selectedHostel} 
            onChange={e => setSelectedHostel(e.target.value)}
            disabled={orderStatus === 'tracking'}
          >
            {HOSTELS.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label><Utensils size={14} className="inline-icon" /> Choose Mess</label>
          <select 
            value={selectedMess} 
            onChange={e => setSelectedMess(e.target.value)}
            disabled={orderStatus === 'tracking'}
          >
            {MESSES.map(m => (
              <option key={m.id} value={m.id}>
                {m.name} (₹{m.price}/meal) - {m.rating}★
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label>Meal Type</label>
            <select value={mealType} onChange={e => setMealType(e.target.value)} disabled={orderStatus === 'tracking'}>
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
            </select>
          </div>
          <div className="form-group">
            <label>Quantity</label>
            <input 
              type="number" 
              min="1" max="20" 
              value={quantity} 
              onChange={e => setQuantity(Number(e.target.value))}
              disabled={orderStatus === 'tracking'}
            />
          </div>
        </div>

        <div className="order-summary">
          <div className="order-row">
            <span>Distance</span>
            <span>{Math.floor(distance)} km</span>
          </div>
          <div className="order-row">
            <span>Estimated ETA</span>
            <span>{calculatedEta} mins</span>
          </div>
          <div className="total-row">
            <span>Total Amount</span>
            <span>₹{totalAmount}</span>
          </div>
        </div>

        <button 
          className="btn-primary" 
          onClick={handleSendParcel}
          disabled={orderStatus === 'tracking'}
          style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
        >
          {orderStatus === 'tracking' ? (
            <>Tracking Delivery...</>
          ) : orderStatus === 'delivered' ? (
            <><CheckCircle2 size={20} /> Delivered!</>
          ) : (
            <><Truck size={20} /> Send Parcel</>
          )}
        </button>
      </div>

      {/* Interactive Map Panel */}
      <div className="panel glass-panel" style={{ padding: 0 }}>
        <div className="map-container" style={{ width: '100%', height: '100%' }}>
          
          {orderStatus === 'tracking' && (
            <div className="eta-overlay pulsing-border">
              <span style={{ fontSize: '0.9rem', letterSpacing: '2px', color: '#a0a0b0' }}>ARRIVING IN</span>
              <h2>{eta} <span style={{fontSize:'1rem'}}>MINS</span></h2>
            </div>
          )}

          <div className="map">
            {/* Render Hostels */}
            {HOSTELS.map(h => (
              <div 
                key={h.id} 
                className={`location-dot ${selectedHostel === h.id ? 'selected' : ''}`}
                style={{ left: `${h.x}%`, top: `${h.y}%` }}
                onClick={() => orderStatus !== 'tracking' && setSelectedHostel(h.id)}
              >
                <div className="dot hostel"><Home size={14} /></div>
                <div className="location-label">{h.name}</div>
              </div>
            ))}

            {/* Render Messes */}
            {MESSES.map(m => (
              <div 
                key={m.id} 
                className={`location-dot ${selectedMess === m.id ? 'selected' : ''}`}
                style={{ left: `${m.x}%`, top: `${m.y}%` }}
                onClick={() => orderStatus !== 'tracking' && setSelectedMess(m.id)}
              >
                <div className="dot mess"><Utensils size={14} /></div>
                <div className="location-label">{m.name}</div>
              </div>
            ))}

            {/* Delivery Agent (only visible during tracking) */}
            {orderStatus === 'tracking' && (
              <div 
                className="delivery-agent pulsing-border"
                style={{ left: `${agentPos.x}%`, top: `${agentPos.y}%` }}
              >
                <Truck size={16} />
              </div>
            )}
            
            {/* SVG Line to show path roughly */}
            {(selectedHostel && selectedMess) && (
              <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}>
                <line 
                  x1={`${activeMess.x}%`} 
                  y1={`${activeMess.y}%`} 
                  x2={`${activeHostel.x}%`} 
                  y2={`${activeHostel.y}%`} 
                  stroke="rgba(255,255,255,0.15)" 
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
              </svg>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
