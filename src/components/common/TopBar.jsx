import React from 'react';
import { Menu, User, Sun, Briefcase, ShoppingCart } from 'lucide-react';
import { usePersona } from '../../context/PersonaContext';

const TopBar = ({ toggleSidebar }) => {
  const { persona, setPersona } = usePersona();

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="btn-icon" onClick={toggleSidebar}>
          <Menu size={24} />
        </button>
        <div className="logo-text text-gradient">CropNode Nexus</div>
      </div>
      
      <div className="topbar-right">
        {/* Theme/Persona Switcher for Demo Purposes */}
        <select 
          value={persona} 
          onChange={(e) => setPersona(e.target.value)}
          style={{
            padding: '0.4rem',
            borderRadius: '0.5rem',
            border: '1px solid var(--color-gray-200)',
            background: 'rgba(255,255,255,0.8)',
            cursor: 'pointer',
            marginRight: '1rem',
            fontFamily: 'var(--font-body)'
          }}
        >
          <option value="farmer">Farmer (Green)</option>
          <option value="worker">Worker (Blue)</option>
          <option value="vendor">Vendor (Orange)</option>
        </select>
        
        <button className="btn-icon">
          <User size={24} color="var(--theme-primary)" />
        </button>
      </div>
    </header>
  );
};

export default TopBar;
