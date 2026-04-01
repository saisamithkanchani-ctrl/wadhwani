import React from 'react';
import { Sprout, TrendingUp, MapPin, Zap } from 'lucide-react';

const AICropPredictor = () => (
  <div className="glass-card" style={{ gridColumn: 'span 2' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
      <div style={{ padding: '0.5rem', background: 'rgba(21, 128, 61, 0.1)', borderRadius: '0.5rem' }}>
        <Sprout className="text-primary" size={24} />
      </div>
      <h2 style={{ margin: 0 }}>AI Crop Predictor</h2>
    </div>
    
    <div style={{
      background: 'linear-gradient(90deg, var(--theme-primary-dark), var(--theme-primary))',
      color: 'white',
      padding: '1.5rem',
      borderRadius: '0.75rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <Zap style={{ position: 'absolute', right: '1rem', top: '1rem', opacity: 0.2, rotate: '15deg' }} size={64} />
      <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Best Yield for April: <strong style={{ color: 'var(--theme-accent)' }}>Turmeric</strong></h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem' }}>
        <TrendingUp color="var(--theme-accent)" />
        <span style={{ fontWeight: 600 }}>Expected ROI: 22%</span>
      </div>
      <p style={{ marginTop: '1rem', opacity: 0.9, fontSize: '0.9rem' }}>
        Based on current soil moisture (42%) and upcoming rainfall predictions, turmeric will yield the highest market return.
      </p>
    </div>
  </div>
);

const GridMapWidget = () => (
  <div className="glass-card" style={{ gridColumn: 'span 2' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
      <MapPin className="text-primary" size={24} />
      <h2 style={{ margin: 0 }}>Land Grid Diagnostics</h2>
    </div>
    
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: '0.5rem',
      height: '250px',
      padding: '0.5rem',
      background: '#e5e7eb',
      borderRadius: '0.75rem',
      position: 'relative'
    }}>
      {/* Simulation of a grid view map */}
      {[...Array(8)].map((_, i) => (
        <div key={i} style={{
          background: i === 2 || i === 5 ? 'rgba(245, 158, 11, 0.6)' : i === 7 ? 'rgba(239, 68, 68, 0.6)' : 'rgba(34, 197, 94, 0.6)',
          borderRadius: '0.25rem',
          border: '1px solid rgba(255,255,255,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 600,
          color: 'white',
          textShadow: '0 1px 2px rgba(0,0,0,0.4)',
          cursor: 'pointer',
          transition: 'transform 0.2s, opacity 0.2s',
          fontSize: '0.8rem'
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; e.currentTarget.style.opacity = '1'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.opacity = '0.9'; }}
        >
          Grid {i+1}
          <br/>
          {i === 2 || i === 5 ? 'Dry' : i === 7 ? 'Needs N2' : 'Optimal'}
        </div>
      ))}
      <div style={{ position: 'absolute', bottom: '1rem', right: '1rem', background: 'white', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.75rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        Click a parcel to view deep soil analytics
      </div>
    </div>
  </div>
);

const AdBanner = () => (
  <div className="glass-card" style={{ background: 'var(--theme-primary-dark)', color: 'white', display: 'flex', flexDirection: 'column', alignContent: 'center', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '2rem' }}>
    <h3 style={{ marginBottom: '1rem', color: 'var(--theme-accent)' }}>Partner Offers</h3>
    <img 
      src="https://images.unsplash.com/photo-1592982537447-6f29471f4beb?auto=format&fit=crop&q=80&w=200&h=150" 
      alt="Tractor" 
      style={{ borderRadius: '0.5rem', marginBottom: '1rem', width: '100%', height: '120px', objectFit: 'cover' }} 
    />
    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Smart Tractors 5000</h4>
    <p style={{ fontSize: '0.85rem', opacity: 0.8, marginBottom: '1.5rem' }}>
      Premium Organic Fertilizers & Autonomous Machinery for your next harvest.
    </p>
    <button className="btn-primary" style={{ background: 'white', color: 'var(--theme-primary-dark)', width: '100%' }}>
      Claim 15% Discount
    </button>
  </div>
);

const FarmerDashboard = () => {
  return (
    <div>
      <h1 className="text-primary" style={{ marginBottom: '0.5rem' }}>Farmer's Command Center</h1>
      <p className="text-muted" style={{ marginBottom: '2rem' }}>Optimize your yield, manage land grids, and access exclusive agricultural deals.</p>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.5rem'
      }}>
        <div style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: '1fr', flex: 2 }}>
          <AICropPredictor />
          <GridMapWidget />
        </div>
        <div style={{ flex: 1 }}>
          <AdBanner />
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
