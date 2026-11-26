import React from 'react';
import './CtaBanner.css';
import { IconArrowRight, IconShield, IconSparkles } from '../common/Icons';

const CtaBanner = ({ onOpenDemo }) => {
  return (
    <section className="cta-banner-section">
      <div className="container">
        <div className="cta-banner-card">
          <div className="cta-glow-bg"></div>
          <div className="cta-content-inner">
            <div className="cta-badge-wrap">
              <span className="badge badge-emerald">
                <IconSparkles size={14} /> Get Started in Under 48 Hours
              </span>
            </div>
            <h2 className="cta-heading">
              Ready to Transform Your Foundation with an Enterprise Donor CRM?
            </h2>
            <p className="cta-subheading">
              Consolidate online & offline donations in a unified <strong>Donor CRM</strong>, eliminate bank reconciliation headaches, and empower field teams with GPS-verified donation box tracking.
            </p>

            <div className="cta-buttons-row">
              <button onClick={onOpenDemo} className="btn btn-primary btn-lg cta-main-btn">
                Schedule Live System Demo <IconArrowRight size={18} />
              </button>
              <button onClick={onOpenDemo} className="btn btn-secondary btn-lg">
                Request Agency Pricing Proposal
              </button>
            </div>

            <div className="cta-guarantees">
              <div className="guarantee-item">
                <IconShield size={16} /> 100% Shariah Compliant Fund Segregation
              </div>
              <span className="bullet-sep">•</span>
              <div className="guarantee-item">
                ✓ Free Historical Donor CRM Data Migration
              </div>
              <span className="bullet-sep">•</span>
              <div className="guarantee-item">
                ✓ Dedicated Support & On-Site Staff Training
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
