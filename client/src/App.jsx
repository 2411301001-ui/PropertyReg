import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import StampDutyModal from './components/StampDutyModal';
import Home from './pages/Home';
import CitizenDashboard from './pages/CitizenDashboard';
import RegistrationWizard from './pages/RegistrationWizard';
import PropertySearch from './pages/PropertySearch';
import DocumentCenter from './pages/DocumentCenter';
import IdentityVerification from './pages/IdentityVerification';
import PropertyCertificate from './pages/PropertyCertificate';

export default function App() {
  const [calcModalOpen, setCalcModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background font-sans">
      <Navbar onOpenCalculator={() => setCalcModalOpen(true)} />
      
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home onOpenCalculator={() => setCalcModalOpen(true)} />} />
          <Route path="/dashboard" element={<CitizenDashboard onOpenCalculator={() => setCalcModalOpen(true)} />} />
          <Route path="/register" element={<RegistrationWizard />} />
          <Route path="/search" element={<PropertySearch />} />
          <Route path="/documents" element={<DocumentCenter />} />
          <Route path="/verify-identity" element={<IdentityVerification />} />
          <Route path="/certificate/:id" element={<PropertyCertificate />} />
          <Route path="/certificate" element={<PropertyCertificate />} />
        </Routes>
      </div>

      <Footer />

      {/* Global Stamp Duty Calculator Modal */}
      <StampDutyModal isOpen={calcModalOpen} onClose={() => setCalcModalOpen(false)} />
    </div>
  );
}
