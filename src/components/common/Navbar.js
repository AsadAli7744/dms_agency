import React, { useState, useEffect } from 'react';
import './Navbar.css';
import { 
  IconHeart, 
  IconMenu, 
  IconX, 
  IconArrowRight, 
  IconSparkles, 
  IconChevronDown,
  IconUsers,
  IconCreditCard,
  IconBox,
  IconRefreshCw,
  IconMapPin
} from './Icons';

const Navbar = ({ onOpenDemo }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modulesDropdownOpen, setModulesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => {
    setMobileMenuOpen(false);
    setModulesDropdownOpen(false);
  };

  return (
    <>
      {/* Top Banner Notice */}
      <div className="top-announcement-bar">
        <div className="container announcement-inner">
          <span className="announcement-badge">
            <IconSparkles size={13} /> Full Agency Suite
          </span>
          <span className="announcement-text">
            Enterprise Donor CRM, Modern NGO Web Studio, Google Ad Grants ($10k/mo), GPS Field Boxes & Auto-Reconciliation
          </span>
          <button onClick={onOpenDemo} className="announcement-link">
            Explore Demo <IconArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className={`navbar-header ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container-fluid">
          {/* Brand Logo */}
          <a href="#hero" className="navbar-brand">
            <div className="brand-icon-box">
              <IconHeart size={20} className="brand-icon" />
            </div>
            <div className="brand-text-group">
              <span className="brand-name">DMS<span className="brand-accent">Agency</span></span>
              <span className="brand-tagline">Donor CRM & Philanthropy ERP</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="desktop-nav">
            {/* Modules with Dropdown */}
            <div 
              className="nav-dropdown-wrapper"
              onMouseEnter={() => setModulesDropdownOpen(true)}
              onMouseLeave={() => setModulesDropdownOpen(false)}
            >
              <a href="#modules" className="nav-item nav-item-dropdown">
                <span>Modules</span>
                <IconChevronDown size={14} className={`dropdown-caret ${modulesDropdownOpen ? 'open' : ''}`} />
              </a>

              {modulesDropdownOpen && (
                <div className="modules-mega-menu animate-fade-in">
                  <div className="mega-menu-grid">
                    <a href="#modules" onClick={closeMenu} className="mega-menu-item">
                      <div className="mega-icon-box">
                        <IconUsers size={18} />
                      </div>
                      <div>
                        <div className="mega-item-title">Donor CRM & Pipeline</div>
                        <div className="mega-item-desc">9-stage donor pipeline & CSR multi-POC</div>
                      </div>
                    </a>

                    <a href="#modules" onClick={closeMenu} className="mega-menu-item">
                      <div className="mega-icon-box">
                        <IconCreditCard size={18} />
                      </div>
                      <div>
                        <div className="mega-item-title">Donations Hub</div>
                        <div className="mega-item-desc">Meezan, Stripe, PayFast & Zakat slips</div>
                      </div>
                    </a>

                    <a href="#field-collections" onClick={closeMenu} className="mega-menu-item">
                      <div className="mega-icon-box">
                        <IconBox size={18} />
                      </div>
                      <div>
                        <div className="mega-item-title">Donation Boxes & GPS</div>
                        <div className="mega-item-desc">Shop/mosque boxes & field agent console</div>
                      </div>
                    </a>

                    <a href="#reconciliation" onClick={closeMenu} className="mega-menu-item">
                      <div className="mega-icon-box">
                        <IconRefreshCw size={18} />
                      </div>
                      <div>
                        <div className="mega-item-title">Bank Reconciliation</div>
                        <div className="mega-item-desc">Meezan CSV & Faysal Excel auto-matcher</div>
                      </div>
                    </a>

                    <a href="#geography" onClick={closeMenu} className="mega-menu-item">
                      <div className="mega-icon-box">
                        <IconMapPin size={18} />
                      </div>
                      <div>
                        <div className="mega-item-title">7-Tier Geographic Master</div>
                        <div className="mega-item-desc">Regional scoping & territory routes</div>
                      </div>
                    </a>

                    <a href="#modules" onClick={closeMenu} className="mega-menu-item">
                      <div className="mega-icon-box">
                        <IconHeart size={18} />
                      </div>
                      <div>
                        <div className="mega-item-title">Charity Welfare & Aid</div>
                        <div className="mega-item-desc">Beneficiary scoring & consent logs</div>
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a href="#web-studio" className="nav-item">Web Studio</a>
            <a href="#ads-marketing" className="nav-item">Campaigns & Ads</a>
            <a href="#field-collections" className="nav-item">Donation Boxes</a>
            <a href="#reconciliation" className="nav-item">Reconciliation</a>
            <a href="#pricing" className="nav-item">Pricing</a>
            <a href="#faq" className="nav-item">FAQ</a>
          </nav>

          {/* Action CTAs */}
          <div className="navbar-actions">
            <button onClick={onOpenDemo} className="btn btn-secondary btn-sm nav-login-btn">
              Client Portal
            </button>
            <button onClick={onOpenDemo} className="btn btn-primary btn-sm">
              Book Live Demo
            </button>

            {/* Mobile Hamburger Button */}
            <button 
              className="mobile-toggle-btn" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <IconX size={22} /> : <IconMenu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-drawer animate-fade-in">
            <nav className="mobile-nav-links">
              <a href="#modules" onClick={closeMenu} className="mobile-nav-item">Core Modules</a>
              <a href="#web-studio" onClick={closeMenu} className="mobile-nav-item">NGO Web Studio & CMS</a>
              <a href="#ads-marketing" onClick={closeMenu} className="mobile-nav-item">Campaigns & Paid Ads</a>
              <a href="#field-collections" onClick={closeMenu} className="mobile-nav-item">Donation Box Units</a>
              <a href="#reconciliation" onClick={closeMenu} className="mobile-nav-item">Bank Reconciliation Desk</a>
              <a href="#geography" onClick={closeMenu} className="mobile-nav-item">7-Tier Geographic Master</a>
              <a href="#pricing" onClick={closeMenu} className="mobile-nav-item">Pricing & Packaging</a>
              <a href="#faq" onClick={closeMenu} className="mobile-nav-item">FAQ & Implementation</a>
              <div className="mobile-drawer-actions">
                <button 
                  onClick={() => { closeMenu(); onOpenDemo(); }} 
                  className="btn btn-primary btn-lg" 
                  style={{ width: '100%' }}
                >
                  Schedule System Walkthrough
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Navbar;
