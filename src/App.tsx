import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { CustomerPortal } from './components/CustomerPortal';
import { TechnicianPortal } from './components/TechnicianPortal';
import { AdminDashboard } from './components/AdminDashboard';
import { ServiceType } from './types';
import { Toaster } from 'sonner';

const AppContent: React.FC = () => {
  const { role, setRole } = useApp();
  const [currentView, setCurrentView] = useState<string>('landing');
  const [selectedReportService, setSelectedReportService] = useState<ServiceType | undefined>(undefined);

  const handleOpenReportModal = (serviceId?: ServiceType) => {
    setSelectedReportService(serviceId);
    setRole('customer');
    setCurrentView('customer');
  };

  const handleOpenCctvModal = () => {
    setRole('customer');
    setCurrentView('customer');
  };

  const handleSelectService = (serviceId: ServiceType) => {
    handleOpenReportModal(serviceId);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        onOpenReportModal={() => handleOpenReportModal()}
        onOpenCctvModal={handleOpenCctvModal}
      />

      <main className="flex-1">
        {currentView === 'landing' && (
          <LandingPage
            onSelectService={handleSelectService}
            onOpenReportModal={handleOpenReportModal}
            onOpenCctvModal={handleOpenCctvModal}
          />
        )}

        {currentView === 'customer' && <CustomerPortal />}
        {currentView === 'technician' && <TechnicianPortal />}
        {currentView === 'admin' && <AdminDashboard />}
      </main>

      <Toaster position="top-right" richColors theme="dark" />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
