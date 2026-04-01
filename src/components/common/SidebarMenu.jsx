import React from 'react';
import { NavLink } from 'react-router-dom';
import { Map, ShoppingBag, Users, Store } from 'lucide-react';
import { usePersona } from '../../context/PersonaContext';

const SidebarMenu = ({ isOpen, closeSidebar }) => {
  const { persona } = usePersona();

  return (
    <div className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div style={{ marginBottom: '2rem', paddingLeft: '1rem', fontWeight: 'bold', color: 'var(--color-gray-500)' }}>
        Menu Navigation
      </div>
      
      <NavLink to="/buy" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
        <Map size={20} />
        Buy Land
      </NavLink>
      
      <NavLink to="/sell" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
        <ShoppingBag size={20} />
        Sell Produce/Land
      </NavLink>

      <NavLink to="/hire" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
        <Users size={20} />
        Hire Workers
      </NavLink>
      
      <hr style={{ margin: '1rem 0', border: 'none', borderTop: '1px solid var(--color-gray-200)' }} />

      <NavLink to="/vendor-showcase" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`} onClick={closeSidebar}>
        <Store size={20} />
        Vendor Showcase
      </NavLink>

      <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-gray-500)', paddingLeft: '1rem' }}>
          Active Persona: 
          <strong style={{ marginLeft: '0.2rem', textTransform: 'capitalize', color: 'var(--theme-primary)' }}>
            {persona}
          </strong>
        </p>
      </div>
    </div>
  );
};

export default SidebarMenu;
