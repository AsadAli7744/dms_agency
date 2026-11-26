import React from 'react';
import './Footer.css';
import { IconHeart, IconShield, IconPhone, IconMail, IconArrowRight } from './Icons';

const Footer = ({ onOpenDemo }) => {
  return (
    <footer className="site-footer">
      <div className="container">
        {/* Top Footer Banner */}
        <div className="footer-top-card">
          <div className="footer-top-content">
            <span className="badge badge-emerald">Ready for Transformation?</span>
            <h3 className="footer-top-heading">Empower Your Foundation with an Enterprise Donor CRM</h3>
            <p className="footer-top-desc">
              Schedule a tailored 30-minute system demonstration with our charity technology consultants.
            </p>
          </div>
          <div className="footer-top-cta">
            <button onClick={onOpenDemo} className="btn btn-primary btn-lg">
              Book Live Agency Demo <IconArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="footer-grid">
          {/* Col 1: Brand Info */}
          <div className="footer-brand-col">
            <div className="footer-logo">
              <div className="brand-icon-box">
                <IconHeart size={20} />
              </div>
              <span className="brand-name">DMS<span className="brand-accent">Agency</span></span>
            </div>
            <p className="footer-brand-tagline">
              The premier all-in-one Donor Management System & Donor CRM built for modern charities, welfare trusts, hospitals, and global NGOs.
            </p>
            <div className="footer-compliance-badges">
              <div className="compliance-tag">
                <IconShield size={14} /> Bank-Grade Security
              </div>
              <div className="compliance-tag">
                ✓ 100% Zakat & Sadqa Compliant
              </div>
            </div>
          </div>

          {/* Col 2: Core Modules */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Core Modules</h4>
            <ul className="footer-links-list">
              <li><a href="#modules">Individual & Online Donors</a></li>
              <li><a href="#modules">Corporate CSR & Multi-POC</a></li>
              <li><a href="#modules">9-Stage Stewardship Pipeline</a></li>
              <li><a href="#modules">Donations Hub & Gateways</a></li>
              <li><a href="#web-studio">NGO Web Studio & Builder</a></li>
              <li><a href="#ads-marketing">Paid Ads & Google Grants</a></li>
            </ul>
          </div>

          {/* Col 3: Field & Finance Ops */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Field, Web & Ops</h4>
            <ul className="footer-links-list">
              <li><a href="#web-studio">Dynamic Content Upgrading</a></li>
              <li><a href="#ads-marketing">Ramadan & Zakat Ad Blitz</a></li>
              <li><a href="#field-collections">Donation Box GPS Tracking</a></li>
              <li><a href="#field-collections">Field Agent Console</a></li>
              <li><a href="#reconciliation">Bank Statement Reconciliation</a></li>
              <li><a href="#geography">7-Tier Geographic Master</a></li>
            </ul>
          </div>

          {/* Col 4: Solutions & Packaging */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">SaaS Agency Tiers</h4>
            <ul className="footer-links-list">
              <li><a href="#pricing">Donor CRM Foundation</a></li>
              <li><a href="#pricing">Donation & Field Ops Suite</a></li>
              <li><a href="#pricing">Enterprise ERP & Recon</a></li>
              <li><a href="#faq">Integration & Deployment</a></li>
              <li><a href="#faq">Offline Field Sync</a></li>
              <li><a href="#faq">WhatsApp & Email Webhooks</a></li>
            </ul>
          </div>

          {/* Col 5: Contact & Touch */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Get In Touch</h4>
            <ul className="footer-contact-list">
              <li>
                <IconMail size={16} />
                <span>solutions@dmsagency.cloud</span>
              </li>
              <li>
                <IconPhone size={16} />
                <span>+92 300 1234567 / +1 (800) 555-DMS</span>
              </li>
              <li>
                <span className="availability-dot"></span>
                <span>Consultants available Mon-Sat</span>
              </li>
            </ul>
            <div className="footer-portal-prompt">
              <button onClick={onOpenDemo} className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
                Client Portal Sign In
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">
            © {new Date().getFullYear()} DMS Agency ERP Platform. All rights reserved. Built for Non-Profits, Foundations & Philanthropic Institutions.
          </p>
          <div className="footer-legal-links">
            <a href="#privacy">Privacy Policy</a>
            <span className="dot-divider">•</span>
            <a href="#terms">Terms of Service</a>
            <span className="dot-divider">•</span>
            <a href="#security">Security & Compliance</a>
            <span className="dot-divider">•</span>
            <a href="#status">System Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
