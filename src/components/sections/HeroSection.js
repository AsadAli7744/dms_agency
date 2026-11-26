import React from 'react';
import './HeroSection.css';
import ScreenPlaceholder from '../common/ScreenPlaceholder';
import { IconArrowRight, IconCheck } from '../common/Icons';

const HeroSection = ({ onOpenDemo }) => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg-glow"></div>
      <div className="container hero-container">
        {/* Hero Eyebrow Pill */}
        <div className="hero-eyebrow-wrap animate-fade-in">
          <div className="hero-eyebrow-pill">
            <span className="pill-dot"></span>
            <span className="pill-text">Enterprise Donor CRM & Philanthropic Operating System</span>
            <span className="pill-tag">v2.4 Release</span>
          </div>
        </div>

        {/* SEO H1 Headline */}
        <h1 className="hero-title animate-fade-in">
          The Intelligent <span className="text-gradient-emerald">Donor Management System & Donor CRM</span> for Modern Nonprofits
        </h1>

        {/* SEO Subheading */}
        <p className="hero-subtitle animate-fade-in">
          Cultivate lifelong supporters with an enterprise <strong>Donor CRM</strong>: 9-stage stewardship pipeline, corporate CSR multi-POC tracking, GPS donation box geofencing, modern NGO web studio, and automated bank reconciliation.
        </p>

        {/* Action Buttons */}
        <div className="hero-actions animate-fade-in">
          <button onClick={onOpenDemo} className="btn btn-primary btn-lg hero-cta-btn">
            Book Live System Demo <IconArrowRight size={18} />
          </button>
          <a href="#web-studio" className="btn btn-secondary btn-lg">
            Explore NGO Web Studio & Ads
          </a>
        </div>

        {/* Trust & Compliance Checkpoints */}
        <div className="hero-trust-row animate-fade-in">
          <div className="trust-item">
            <IconCheck size={16} className="trust-icon" />
            <span>9-Stage Donor CRM Pipeline</span>
          </div>
          <div className="trust-item">
            <IconCheck size={16} className="trust-icon" />
            <span>Corporate CSR Donor CRM</span>
          </div>
          <div className="trust-item">
            <IconCheck size={16} className="trust-icon" />
            <span>Google Ad Grants ($10k/mo)</span>
          </div>
          <div className="trust-item">
            <IconCheck size={16} className="trust-icon" />
            <span>100% Zakat & Sadqa Segregated</span>
          </div>
          <div className="trust-item">
            <IconCheck size={16} className="trust-icon" />
            <span>GPS Donation Box Geofencing</span>
          </div>
        </div>

        {/* Primary Screen Mockup Slot */}
        <div className="hero-screen-wrapper animate-fade-in">
          <div className="hero-screen-glow"></div>
          {/*
            SCREEN IMAGE PLACEHOLDER:
            The user can manually provide the `src` prop below to display their screenshot:
            e.g. <ScreenPlaceholder src="/images/hero-dashboard.png" ... />
          */}
          <ScreenPlaceholder
            slotId="hero-overview-dashboard"
            title="Executive Donor CRM, Fundraising & Growth Dashboard"
            subtitle="Recommended: 1600 × 900px • Master Donor CRM Analytics, Pipeline Stages & Growth Funnels"
            skeletonType="dashboard"
            aspectRatio="16/9"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
