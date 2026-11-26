import React, { useState } from 'react';
import './App.css';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import DemoModal from './components/common/DemoModal';
import HeroSection from './components/sections/HeroSection';
import MetricsBanner from './components/sections/MetricsBanner';
import ModulesShowcase from './components/sections/ModulesShowcase';
import WebStudioSection from './components/sections/WebStudioSection';
import AdsMarketingSection from './components/sections/AdsMarketingSection';
import FieldCollectionsSection from './components/sections/FieldCollectionsSection';
import ReconciliationSection from './components/sections/ReconciliationSection';
import GeoAndCommsSection from './components/sections/GeoAndCommsSection';
import CrossCuttingSection from './components/sections/CrossCuttingSection';
import PricingSection from './components/sections/PricingSection';
import FaqSection from './components/sections/FaqSection';
import CtaBanner from './components/sections/CtaBanner';

function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const handleOpenDemo = () => setIsDemoModalOpen(true);
  const handleCloseDemo = () => setIsDemoModalOpen(false);

  return (
    <div className="app-root">
      {/* Sticky Navigation */}
      <Navbar onOpenDemo={handleOpenDemo} />

      <main id="main-content">
        {/* Hero Section with H1, value prop & Primary Dashboard Screen Slot */}
        <HeroSection onOpenDemo={handleOpenDemo} />

        {/* Live Metrics & Impact Highlights */}
        <MetricsBanner />

        {/* Core Functional Modules Tabbed Showcase with designated Screen Slots */}
        <ModulesShowcase onOpenDemo={handleOpenDemo} />

        {/* Modern NGO Website Creation, Hosting & Dynamic Content Upgrading */}
        <WebStudioSection onOpenDemo={handleOpenDemo} />

        {/* Campaigns, Paid Ads (Meta, Google Grants, TikTok) & Growth Marketing */}
        <AdsMarketingSection onOpenDemo={handleOpenDemo} />

        {/* Deep Dive: Field Collections, Mosque Units & GPS Geofence Audits */}
        <FieldCollectionsSection onOpenDemo={handleOpenDemo} />

        {/* Deep Dive: Bank Statement Reconciliation Workbench (Meezan/Faysal Auto-Matching) */}
        <ReconciliationSection onOpenDemo={handleOpenDemo} />

        {/* Deep Dive: 7-Tier Geographic Master & Multi-Channel Communications */}
        <GeoAndCommsSection onOpenDemo={handleOpenDemo} />

        {/* Cross-Cutting Platform Infrastructure (Gateways, Sync, Security, Hierarchy) */}
        <CrossCuttingSection />

        {/* SaaS Agency Packaging & Pricing Plans */}
        <PricingSection onOpenDemo={handleOpenDemo} />

        {/* SEO FAQ Accordion with Schema Support */}
        <FaqSection onOpenDemo={handleOpenDemo} />

        {/* High-Converting Closing Call-to-Action */}
        <CtaBanner onOpenDemo={handleOpenDemo} />
      </main>

      {/* Comprehensive 5-Column Footer */}
      <Footer onOpenDemo={handleOpenDemo} />

      {/* Interactive VIP Demo Request Modal */}
      <DemoModal isOpen={isDemoModalOpen} onClose={handleCloseDemo} />
    </div>
  );
}

export default App;
