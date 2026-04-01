import React from 'react';
import { Store, Tag, Link } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VendorShowcase = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1 className="text-primary" style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Store size={32} /> Vendor Showcase
      </h1>
      <p className="text-muted" style={{ marginBottom: '2rem' }}>
        Discover the best deals on machinery, seeds, and smart agriculture technology.
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        {[
          { title: 'Smart Tractor 5000', price: '$45,000', stock: '12 Left', img: 'https://images.unsplash.com/photo-1592982537447-6f29471f4beb?auto=format&fit=crop&q=80&w=400&h=250' },
          { title: 'Organic N2 Fertilizer', price: '$120 / ton', stock: '450 Tons', img: 'https://images.unsplash.com/photo-1586770284589-399fb1b5eeb5?auto=format&fit=crop&q=80&w=400&h=250' },
          { title: 'Premium Turmeric Seeds', price: '$45 / kg', stock: '85 Kg', img: 'https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?auto=format&fit=crop&q=80&w=400&h=250' },
          { title: 'AI Soil Monitor Array', price: '$1,200', stock: '5 Units', img: 'https://images.unsplash.com/photo-1581092580497-e0d00f91ab42?auto=format&fit=crop&q=80&w=400&h=250' },
        ].map((item, i) => (
          <div key={i} className="glass-card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <img src={item.img} alt={item.title} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ marginBottom: '0.5rem' }}>{item.title}</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--color-gray-800)' }}>
                <span style={{ fontWeight: 600, color: 'var(--theme-primary-dark)' }}>{item.price}</span>
                <span>{item.stock}</span>
              </div>
              <button className="btn-primary" style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <Tag size={16} /> Buy Deal
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button 
          className="btn-primary" 
          onClick={() => navigate('/buy')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-gray-800)' }}
        >
          <Link size={16} /> Return to Land Marketplace
        </button>
      </div>
    </div>
  );
};

export default VendorShowcase;
