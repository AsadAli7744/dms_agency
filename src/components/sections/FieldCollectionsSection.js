import React from 'react';
import './FieldCollectionsSection.css';
import SectionHeader from '../common/SectionHeader';
import ScreenPlaceholder from '../common/ScreenPlaceholder';
import { IconBox, IconMapPin, IconShield, IconArrowRight, IconSparkles } from '../common/Icons';

const boxHighlights = [
  {
    icon: IconMapPin,
    title: 'GPS Geofencing & On-Site Radius Check',
    desc: 'Each physical box or mosque unit is pinned with latitude/longitude. When an agent submits a collection, the system validates that they are physically within the designated geofence radius.'
  },
  {
    icon: IconBox,
    title: 'Lifecycle & Hardware State Machine',
    desc: 'Track units across active, inactive, removed, broken, SNR (Safe Not Reached), or misplaced. Manage key and lock serial numbers, routes, and assigned shopkeepers.'
  },
  {
    icon: IconShield,
    title: 'Tamper-Proof Audit & Bag Seals',
    desc: 'Agents capture time-stamped photo evidence of the box condition, sealed collection bag serials, and shopkeeper signatures before status moves to Verified.'
  },
  {
    icon: IconSparkles,
    title: 'Field Agent Mobile Console',
    desc: 'A touch-optimized mobile interface displaying pending routes, overdue boxes, uncollected mosques, and real-time pending cash in transit.'
  }
];

const FieldCollectionsSection = ({ onOpenDemo }) => {
  return (
    <section id="field-collections" className="section-wrapper bg-white">
      <div className="container">
        <SectionHeader
          badge="Hardware & Field Logistics"
          badgeType="amber"
          title="GPS-Verified Donation Boxes &"
          titleHighlight="Field Agent Console"
          subtitle="Gain 100% visibility over physical cash collections across thousands of retail shops, mosques, and public hubs with real-time geofence validation and mobile audit trails."
        />

        <div className="field-grid">
          {/* Left: Screen Placeholder for Field Console / Map */}
          <div className="field-screen-col">
            {/*
              SCREEN IMAGE PLACEHOLDER:
              Replace with real screenshot by passing `src`:
              <ScreenPlaceholder src="/images/field-agent-console.png" ... />
            */}
            <ScreenPlaceholder
              slotId="field-agent-mobile-console"
              title="Field Agent Console & GPS Route Navigation"
              subtitle="Recommended: 1280 × 720px • Geofence Radius & Box Serial Tracking"
              skeletonType="map"
              aspectRatio="16/10"
            />
          </div>

          {/* Right: Key Value Props */}
          <div className="field-content-col">
            <div className="field-status-pills">
              <span className="status-pill active">● Active Units</span>
              <span className="status-pill pending">● Overdue Check</span>
              <span className="status-pill broken">● Maintenance</span>
              <span className="status-pill verified">● Bank Deposited</span>
            </div>

            <div className="field-cards-list">
              {boxHighlights.map((item, idx) => {
                const ItemIcon = item.icon;
                return (
                  <div key={idx} className="field-feature-card">
                    <div className="field-feature-icon-box">
                      <ItemIcon size={20} />
                    </div>
                    <div className="field-feature-info">
                      <h4 className="field-feature-title">{item.title}</h4>
                      <p className="field-feature-desc">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="field-action-wrap">
              <button onClick={onOpenDemo} className="btn btn-primary btn-md">
                View Field Box GPS Demo <IconArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FieldCollectionsSection;
