import React from 'react';
import { Map as MapIcon, Link } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LandMarketplace = ({ mode }) => {
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="text-primary" style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <MapIcon size={32} /> 
        Land Marketplace ({mode === 'buy' ? 'Acquire' : 'Liquidate'})
      </h1>
      <p className="text-muted" style={{ marginBottom: '2rem' }}>
        {mode === 'buy' ? 'Browse active grids for sale or lease.' : 'List your grids for prospective buyers and set terms.'}
      </p>

      <div className="glass-card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
        <MapIcon size={64} style={{ color: 'var(--theme-primary)', opacity: 0.5, marginBottom: '1rem' }} />
        <h2 style={{ marginBottom: '1rem' }}>Interactive Grid Mapper</h2>
        <p style={{ maxWidth: '600px', margin: '0 auto 2rem auto', color: 'var(--color-gray-800)' }}>
          Zoom into parcels to view real-time soil data, crop history, and legal boundaries. Our high-fidelity map overlays market rates directly on the terrain.
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gridTemplateRows: 'repeat(3, 100px)',
          gap: '0.5rem',
          maxWidth: '800px',
          margin: '0 auto 2rem auto',
          background: 'rgba(255,255,255,0.4)',
          padding: '1rem',
          borderRadius: '1rem',
          border: '1px solid rgba(0,0,0,0.05)'
        }}>
          {[...Array(18)].map((_, i) => (
            <div key={i} style={{
              background: i % 3 === 0 ? 'rgba(34, 197, 94, 0.4)' : i % 5 === 0 ? 'rgba(239, 68, 68, 0.4)' : 'rgba(209, 213, 219, 0.4)',
              borderRadius: '0.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              color: 'var(--color-gray-800)',
              cursor: 'pointer',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              C-{i+1}
            </div>
          ))}
        </div>

        <button 
          className="btn-primary" 
          onClick={() => navigate('/vendor-showcase')}
          style={{ display: 'flex', alignItems: 'center', margin: '0 auto', gap: '0.5rem' }}
        >
          <Link size={16} /> Look at Vendors Instead
        </button>
      </div>
    </div>
  );
};

export default LandMarketplace;
