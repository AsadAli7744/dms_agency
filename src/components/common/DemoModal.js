import React, { useState, useEffect } from 'react';
import './DemoModal.css';
import { IconX, IconCheck, IconShield } from './Icons';

const DemoModal = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    orgName: '',
    orgType: 'Welfare Trust / NGO',
    modulesInterest: 'All-in-One ERP, Web Studio & Ads Growth',
  });

  // Lock body scroll and reset state when opened
  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);

      return () => {
        document.body.style.overflow = originalOverflow || 'unset';
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <button 
          type="button" 
          className="modal-close-btn" 
          onClick={onClose} 
          aria-label="Close modal"
        >
          <IconX size={20} />
        </button>

        {submitted ? (
          <div className="modal-success-state">
            <div className="success-icon-bubble">
              <IconCheck size={36} />
            </div>
            <h3 className="success-title">Walkthrough Request Received!</h3>
            <p className="success-text">
              Thank you, <strong>{formData.name || 'valued partner'}</strong>. Our senior philanthropy ERP solutions architect will reach out to <strong>{formData.email}</strong> within 4 business hours to schedule your live tailored system demonstration.
            </p>
            <div className="success-action">
              <button type="button" onClick={onClose} className="btn btn-primary btn-md">
                Return to Site
              </button>
            </div>
          </div>
        ) : (
          <div className="modal-body">
            <div className="modal-header">
              <div className="modal-badge-wrapper">
                <span className="badge badge-emerald">Interactive Demonstration</span>
              </div>
              <h3 className="modal-title">Schedule a Tailored DMS Agency Walkthrough</h3>
              <p className="modal-subtitle">
                See how our Donor CRM, GPS Field Boxes, NGO Web Studio & Meezan/Faysal Auto-Reconciliation can accelerate your foundation's impact.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Ayesha Khan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Official Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="ayesha@foundation.org"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+92 300 1234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Organization / Trust Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Al-Khidmat / Hope Foundation"
                    value={formData.orgName}
                    onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label>Organization Type</label>
                  <select
                    value={formData.orgType}
                    onChange={(e) => setFormData({ ...formData, orgType: e.target.value })}
                  >
                    <option>Welfare Trust / NGO</option>
                    <option>Hospital & Healthcare Network</option>
                    <option>Educational / Scholarship Foundation</option>
                    <option>Disaster Relief & Food Program</option>
                    <option>Corporate CSR Foundation</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Primary Area of Interest</label>
                  <select
                    value={formData.modulesInterest}
                    onChange={(e) => setFormData({ ...formData, modulesInterest: e.target.value })}
                  >
                    <option>All-in-One ERP, Web Studio & Ads Growth</option>
                    <option>NGO Modern Website Creation & CMS</option>
                    <option>Paid Ads, Campaigns & Google Grants ($10k/mo)</option>
                    <option>Donor CRM & 9-Stage Stewardship Pipeline</option>
                    <option>Donation Boxes GPS & Field Agent Console</option>
                    <option>Bank Reconciliation Workbench (Meezan/Faysal)</option>
                    <option>Charity & Beneficiary Welfare Pipeline</option>
                  </select>
                </div>
              </div>

              <div className="modal-trust-notice">
                <IconShield size={16} />
                <span>Zero-commitment walkthrough. Your data is 100% confidential.</span>
              </div>

              <div className="modal-submit-wrap">
                <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                  Request VIP System Demo
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default DemoModal;
