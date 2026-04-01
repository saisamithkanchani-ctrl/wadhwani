import React from 'react';
import { Briefcase, Star, MapPin, CheckCircle2 } from 'lucide-react';

const JobBoard = () => (
  <div className="glass-card" style={{ gridColumn: 'span 2' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
      <Briefcase className="text-primary" size={24} />
      <h2 style={{ margin: 0 }}>Available Labor Contracts</h2>
    </div>
    
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {[
        { title: 'Harvesting Wheat', location: 'Grid B - North Farm', duration: '3 Days', rate: '$150/day' },
        { title: 'Tractor Operator', location: 'Grid C - Valley East', duration: '1 Week', rate: '$200/day' },
        { title: 'Irrigation Setup', location: 'Grid A - Main', duration: '2 Days', rate: '$180/day' }
      ].map((job, i) => (
        <div key={i} style={{ 
          padding: '1rem', 
          background: 'rgba(255,255,255,0.5)', 
          borderRadius: '0.5rem', 
          border: '1px solid var(--color-gray-200)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <h4 style={{ margin: 0, fontSize: '1.1rem' }}>{job.title}</h4>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.25rem', color: 'var(--color-gray-800)', fontSize: '0.9rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={14}/> {job.location}</span>
              <span>{job.duration}</span>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontWeight: 700, color: 'var(--theme-primary)' }}>{job.rate}</div>
            <button className="btn-primary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem', marginTop: '0.25rem' }}>Apply</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const WorkerProfile = () => (
  <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
    <div style={{ position: 'relative', marginBottom: '1rem' }}>
      <img 
        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150" 
        alt="Profile" 
        style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--theme-primary)' }} 
      />
      <div style={{ position: 'absolute', bottom: 0, right: 0, background: 'var(--theme-accent)', color: 'white', borderRadius: '50%', padding: '0.2rem' }}>
        <CheckCircle2 size={16} />
      </div>
    </div>
    <h3 style={{ margin: 0 }}>Arjun Verma</h3>
    <p style={{ color: 'var(--color-gray-800)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Senior Tractor Operator</p>
    
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#f59e0b', fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem' }}>
      4.8 <Star size={20} fill="#f59e0b" />
      <span style={{ fontSize: '0.8rem', color: 'var(--color-gray-800)', marginLeft: '0.25rem', fontWeight: 400 }}>(124 Ratings)</span>
    </div>
    
    <div style={{ width: '100%', background: 'rgba(29, 78, 216, 0.1)', padding: '1rem', borderRadius: '0.5rem' }}>
      <h4 style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--theme-primary-dark)' }}>Recent Review</h4>
      <p style={{ fontSize: '0.85rem', fontStyle: 'italic', margin: 0 }}>"Arjun is punctual and handles machinery with extreme care. Highly recommended."</p>
    </div>
  </div>
);

const WorkerDashboard = () => {
  return (
    <div>
      <h1 className="text-primary" style={{ marginBottom: '0.5rem' }}>Professional Worker Portal</h1>
      <p className="text-muted" style={{ marginBottom: '2rem' }}>Find high-paying contracts, build your reputation, and manage schedules securely.</p>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(300px, 2fr) minmax(250px, 1fr)',
        gap: '1.5rem'
      }}>
        <JobBoard />
        <WorkerProfile />
      </div>
    </div>
  );
};

export default WorkerDashboard;
