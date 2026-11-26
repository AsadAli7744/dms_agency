import React from 'react';
import './GeoAndCommsSection.css';
import SectionHeader from '../common/SectionHeader';
import ScreenPlaceholder from '../common/ScreenPlaceholder';
import { geographicMasterData } from '../../data/dmsContent';
import { IconMapPin } from '../common/Icons';

const commFeatures = [
  {
    channel: 'Automated WhatsApp Bot & Links',
    desc: 'Instantly send tax-deductible receipts, recurring payment links, and video impact updates directly to donors on WhatsApp.'
  },
  {
    channel: 'Dynamic HTML Receipt Generator',
    desc: 'Produce branded PDF/HTML donation receipts with Zakat/Sadqa declarations, QR code authenticity verification, and donor tax credentials.'
  },
  {
    channel: 'Role-Based Territory Scoping',
    desc: 'Restrict staff and volunteer access by region or city. Managers only see figures and donors belonging to their geographic jurisdiction.'
  },
  {
    channel: 'Offline-First Field Synchronization',
    desc: 'Field agents in remote rural districts log donors, box collections, and aid handovers completely offline with automated conflict resolution.'
  }
];

const GeoAndCommsSection = ({ onOpenDemo }) => {
  return (
    <section id="geography" className="section-wrapper bg-white">
      <div className="container">
        <SectionHeader
          badge="Enterprise Scoping & Automation"
          badgeType="emerald"
          title="7-Tier Geographic Hierarchy &"
          titleHighlight="Multi-Channel Stewardship"
          subtitle="Empower multi-branch foundations with fine-grained regional data isolation, automated WhatsApp/Email donor stewardship, and offline-ready mobile sync."
        />

        <div className="geo-comms-grid">
          {/* Left Column: Geographic Hierarchy Breakdown */}
          <div className="geo-col card-base">
            <div className="geo-header">
              <div className="geo-icon-box">
                <IconMapPin size={22} />
              </div>
              <div>
                <h3 className="geo-card-title">7-Tier Geographic Master</h3>
                <p className="geo-card-desc">Powers territory filters for donors, collection boxes, and team permissions.</p>
              </div>
            </div>

            <div className="geo-tiers-stepper">
              {geographicMasterData.tiers.map((tier, idx) => (
                <div key={idx} className="tier-step-item">
                  <div className="tier-badge">Tier {tier.level}</div>
                  <div className="tier-info">
                    <span className="tier-name">{tier.name}</span>
                    <span className="tier-desc">{tier.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Multi-Channel Communication & Screen Mockup */}
          <div className="comms-col">
            <div className="comms-screen-wrapper">
              {/*
                SCREEN IMAGE PLACEHOLDER:
                Pass `src` prop to display screenshot:
                <ScreenPlaceholder src="/images/geo-master-scoping.png" ... />
              */}
              <ScreenPlaceholder
                slotId="geographic-territory-master"
                title="Geographic Hierarchy & Role Scoping View"
                subtitle="Recommended: 1280 × 720px • Territory Bounds & Route Mapping"
                skeletonType="map"
                aspectRatio="16/9"
              />
            </div>

            <div className="comms-features-grid">
              {commFeatures.map((feat, idx) => (
                <div key={idx} className="comm-feature-box">
                  <h4 className="comm-feature-title">{feat.channel}</h4>
                  <p className="comm-feature-desc">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GeoAndCommsSection;
