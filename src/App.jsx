import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { PersonaProvider, usePersona } from './context/PersonaContext';

// Common Components
import TopBar from './components/common/TopBar';
import SidebarMenu from './components/common/SidebarMenu';

// Pages
import FarmerDashboard from './pages/FarmerDashboard';
import WorkerDashboard from './pages/WorkerDashboard';
import VendorDashboard from './pages/VendorDashboard';
import LandMarketplace from './pages/LandMarketplace';
import VendorShowcase from './pages/VendorShowcase';

const AppContent = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { persona } = usePersona();

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  // Determine root route based on persona
  let RootElement = <FarmerDashboard />;
  if (persona === 'worker') RootElement = <WorkerDashboard />;
  else if (persona === 'vendor') RootElement = <VendorDashboard />;

  return (
    <Router>
      <div className="app-container">
        <TopBar toggleSidebar={toggleSidebar} />
        <SidebarMenu isOpen={sidebarOpen} closeSidebar={() => setSidebarOpen(false)} />
        
        <main className="main-content" onClick={() => sidebarOpen && setSidebarOpen(false)}>
          <Routes>
            <Route path="/" element={RootElement} />
            <Route path="/buy" element={<LandMarketplace mode="buy" />} />
            <Route path="/sell" element={<LandMarketplace mode="sell" />} />
            <Route path="/hire" element={<Navigate to="/" replace />} /> {/* Might route to specific tab on worker dash */}
            <Route path="/vendor-showcase" element={<VendorShowcase />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

function App() {
  return (
    <PersonaProvider>
      <AppContent />
    </PersonaProvider>
  );
}

export default App;
