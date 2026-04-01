import React from 'react';
import { Package, TrendingUp, BarChart2, Eye } from 'lucide-react';

const InventoryManager = () => (
  <div className="glass-card" style={{ gridColumn: 'span 2' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
      <Package className="text-primary" size={24} />
      <h2 style={{ margin: 0 }}>Product Inventory</h2>
    </div>
    
    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
      <thead>
        <tr style={{ borderBottom: '2px solid var(--color-gray-200)', color: 'var(--color-gray-800)' }}>
          <th style={{ padding: '0.75rem 0' }}>Product</th>
          <th>Category</th>
          <th>Stock</th>
          <th>Discount Target</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {[
          { name: 'Smart Tractor 5000', cat: 'Machinery', stock: 12, tgt: 'Local Farmers 15%' },
          { name: 'Organic N2 Fertilizer', cat: 'Chemicals', stock: 450, tgt: 'Grid B Holders 10%' },
          { name: 'Premium Turmeric Seeds', cat: 'Seeds', stock: 85, tgt: 'All 5%' }
        ].map((item, i) => (
          <tr key={i} style={{ borderBottom: '1px solid var(--color-gray-200)', color: 'var(--color-gray-900)' }}>
            <td style={{ padding: '0.75rem 0', fontWeight: 600 }}>{item.name}</td>
            <td style={{ color: 'var(--color-gray-800)' }}>{item.cat}</td>
            <td style={{ fontFamily: 'monospace' }}>{item.stock} units</td>
            <td style={{ color: 'var(--theme-primary)' }}>{item.tgt}</td>
            <td>
              <button className="btn-primary" style={{ padding: '0.2rem 0.5rem', fontSize: '0.8rem' }}>Edit Offer</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const AnalyticsWidget = () => (
  <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      <BarChart2 className="text-primary" size={24} />
      <h3 style={{ margin: 0 }}>Ad Performance</h3>
    </div>
    
    <div style={{ background: 'rgba(194, 65, 12, 0.1)', padding: '1rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-gray-800)' }}>Total Impressions</p>
        <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--theme-primary-dark)' }}>12,450</span>
      </div>
      <Eye size={32} color="var(--theme-primary-light)" opacity={0.5} />
    </div>

    <div style={{ background: 'rgba(37, 99, 235, 0.1)', padding: '1rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-gray-800)' }}>Active Click-Throughs</p>
        <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--theme-accent)' }}>842 <span style={{ fontSize: '0.8rem', color: 'green' }}>↑ 12%</span></span>
      </div>
      <TrendingUp size={32} color="var(--theme-accent)" opacity={0.5} />
    </div>

    <p style={{ fontSize: '0.85rem', color: 'var(--color-gray-800)', margin: 0 }}>
      * Data tracked across all Farmer Dashboards in Grid B and Grid C.
    </p>
  </div>
);

const VendorDashboard = () => {
  return (
    <div>
      <h1 className="text-primary" style={{ marginBottom: '0.5rem' }}>Vendor Analytics Space</h1>
      <p className="text-muted" style={{ marginBottom: '2rem' }}>Monitor inventory flow and analyze ad conversion metrics instantly.</p>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(400px, 2fr) minmax(280px, 1fr)',
        gap: '1.5rem'
      }}>
        <InventoryManager />
        <AnalyticsWidget />
      </div>
    </div>
  );
};

export default VendorDashboard;
