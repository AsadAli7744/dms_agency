import React from 'react';
import './ScreenPlaceholder.css';
import { IconImage, IconSparkles } from './Icons';

/**
 * ScreenPlaceholder Component
 * Provides a stunning styled mockup frame for dashboard screens, pipelines, and modules.
 * When the user is ready, simply supply the `src` prop to display the real screenshot!
 * 
 * @param {string} src - Optional path to the screenshot/image (e.g. '/images/crm-pipeline.png')
 * @param {string} title - Screen / Feature title
 * @param {string} slotId - Identifier for manual image replacement (e.g. 'donor-crm-pipeline')
 * @param {string} subtitle - Recommended aspect ratio or description (e.g. '1280 x 720 • Desktop View')
 * @param {string} variant - 'browser' (default) | 'mobile' | 'compact'
 * @param {string} skeletonType - 'pipeline' | 'dashboard' | 'table' | 'map' | 'cards'
 */
const ScreenPlaceholder = ({
  src,
  alt = 'Dashboard Screen Preview',
  title = 'System Screen Preview',
  slotId = 'screen-slot',
  subtitle = 'Recommended: 1280 × 720px PNG/WebP',
  variant = 'browser',
  skeletonType = 'dashboard',
  aspectRatio = '16/9',
  className = ''
}) => {
  // If the user has added a real image, render it inside the polished frame
  if (src) {
    return (
      <div className={`screen-frame screen-frame-${variant} ${className}`} data-slot-id={slotId}>
        <div className="screen-frame-header">
          <div className="window-controls">
            <span className="dot dot-red"></span>
            <span className="dot dot-yellow"></span>
            <span className="dot dot-green"></span>
          </div>
          <div className="window-title-bar">
            <span className="window-url">app.dmsagency.io/{slotId}</span>
          </div>
        </div>
        <div className="screen-image-container">
          <img src={src} alt={alt || title} className="screen-real-image" />
        </div>
      </div>
    );
  }

  // Otherwise, render the beautiful high-converting placeholder div
  return (
    <div 
      className={`screen-frame screen-frame-${variant} ${className}`} 
      data-slot-id={slotId}
      style={{ '--aspect-ratio': aspectRatio }}
    >
      {/* Top Browser / Window Header */}
      <div className="screen-frame-header">
        <div className="window-controls">
          <span className="dot dot-red"></span>
          <span className="dot dot-yellow"></span>
          <span className="dot dot-green"></span>
        </div>
        <div className="window-title-bar">
          <span className="window-lock-icon">🔒</span>
          <span className="window-url">app.dmsagency.cloud/admin/{slotId}</span>
        </div>
        <div className="window-status-badge">Live System</div>
      </div>

      {/* Screen Placeholder Body */}
      <div className="screen-placeholder-canvas">
        {/* Subtle decorative grid background */}
        <div className="canvas-grid-overlay"></div>

        {/* Center Screen Tag & Image Dropzone Notice */}
        <div className="placeholder-center-meta">
          <div className="placeholder-icon-bubble">
            <IconImage size={28} className="placeholder-icon" />
          </div>
          <div className="placeholder-title-group">
            <div className="placeholder-pill">
              <IconSparkles size={13} />
              <span>SCREEN PLACEHOLDER</span>
            </div>
            <h4 className="placeholder-screen-name">{title}</h4>
            <p className="placeholder-screen-hint">{subtitle}</p>
          </div>
        </div>

        {/* Dynamic High-Tech Simulated UI Skeleton based on skeletonType */}
        <div className={`simulated-ui simulated-${skeletonType}`}>
          {skeletonType === 'dashboard' && (
            <div className="skeleton-grid-dashboard">
              <div className="skeleton-kpi-row">
                <div className="skeleton-kpi-card highlight">
                  <div className="skeleton-kpi-label">Total Donations</div>
                  <div className="skeleton-kpi-value">$2,845,920</div>
                  <div className="skeleton-kpi-trend">+18.4% YoY</div>
                </div>
                <div className="skeleton-kpi-card">
                  <div className="skeleton-kpi-label">Active Donors</div>
                  <div className="skeleton-kpi-value">14,290</div>
                  <div className="skeleton-kpi-trend">+6.2% MoM</div>
                </div>
                <div className="skeleton-kpi-card">
                  <div className="skeleton-kpi-label">Field Boxes Active</div>
                  <div className="skeleton-kpi-value">1,420 Units</div>
                  <div className="skeleton-kpi-trend">98.5% Verified</div>
                </div>
                <div className="skeleton-kpi-card">
                  <div className="skeleton-kpi-label">Reconciled</div>
                  <div className="skeleton-kpi-value">99.8%</div>
                  <div className="skeleton-kpi-trend">Faysal / Meezan</div>
                </div>
              </div>
              <div className="skeleton-chart-row">
                <div className="skeleton-chart-box main-chart">
                  <div className="chart-bars">
                    <span style={{ height: '45%' }}></span>
                    <span style={{ height: '60%' }}></span>
                    <span style={{ height: '52%' }}></span>
                    <span style={{ height: '75%' }}></span>
                    <span style={{ height: '68%' }}></span>
                    <span style={{ height: '90%' }}></span>
                    <span style={{ height: '82%' }}></span>
                    <span style={{ height: '95%' }}></span>
                  </div>
                </div>
                <div className="skeleton-chart-box side-chart">
                  <div className="pie-mockup"></div>
                  <div className="skeleton-mini-rows">
                    <div></div>
                    <div></div>
                    <div></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {skeletonType === 'pipeline' && (
            <div className="skeleton-pipeline">
              <div className="pipeline-col">
                <div className="col-header">1. Lead (42)</div>
                <div className="col-card"></div>
                <div className="col-card"></div>
              </div>
              <div className="pipeline-col">
                <div className="col-header">2. Cultivation (18)</div>
                <div className="col-card"></div>
                <div className="col-card"></div>
              </div>
              <div className="pipeline-col">
                <div className="col-header">3. Ask & Pledge (12)</div>
                <div className="col-card"></div>
              </div>
              <div className="pipeline-col active">
                <div className="col-header">4. Major Donor (8)</div>
                <div className="col-card"></div>
                <div className="col-card"></div>
              </div>
              <div className="pipeline-col">
                <div className="col-header">5. Stewardship (85)</div>
                <div className="col-card"></div>
              </div>
            </div>
          )}

          {skeletonType === 'table' && (
            <div className="skeleton-table">
              <div className="table-row-head">
                <span>Donor / Org</span>
                <span>Category</span>
                <span>Amount</span>
                <span>Gateway / Bank</span>
                <span>Status</span>
              </div>
              <div className="table-row">
                <span className="text-strong">Al-Rehman Foundation</span>
                <span>Corporate CSR</span>
                <span className="text-strong">$25,000</span>
                <span>Meezan Bank Wire</span>
                <span className="badge-mock success">Reconciled</span>
              </div>
              <div className="table-row">
                <span className="text-strong">Dr. Tariq Mahmood</span>
                <span>Individual Zakat</span>
                <span className="text-strong">$5,000</span>
                <span>PayFast Gateway</span>
                <span className="badge-mock success">Completed</span>
              </div>
              <div className="table-row">
                <span className="text-strong">Engr. Salman Qureshi</span>
                <span>Monthly Recurring</span>
                <span className="text-strong">$1,200</span>
                <span>Stripe Auto-Debit</span>
                <span className="badge-mock info">Active</span>
              </div>
            </div>
          )}

          {skeletonType === 'map' && (
            <div className="skeleton-map-view">
              <div className="map-pin pin-1">📍 <span>Box #B-104 (Verified)</span></div>
              <div className="map-pin pin-2">📍 <span>Mosque Unit #M-22</span></div>
              <div className="map-pin pin-3">📍 <span>Shop Route #R-09</span></div>
              <div className="map-route-line"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScreenPlaceholder;
