import React from 'react';
import './AdsMarketingSection.css';
import SectionHeader from '../common/SectionHeader';
import ScreenPlaceholder from '../common/ScreenPlaceholder';
import { adsMarketingPillars } from '../../data/dmsContent';
import { IconMegaphone, IconArrowRight } from '../common/Icons';

const AdsMarketingSection = ({ onOpenDemo }) => {
  return (
    <section id="ads-marketing" className="section-wrapper bg-subtle">
      <div className="container">
        <SectionHeader
          badge="Philanthropic Growth Agency"
          badgeType="amber"
          title="Campaigns, Paid Ads &"
          titleHighlight="Marketing Handling for Charities"
          subtitle="Acquire thousands of recurring donors, unlock $10,000/month in free Google Ad Grants, and maximize peak seasonal giving (Ramadan & Qurbani) with data-driven social ads."
        />

        {/* 4 Feature Cards */}
        <div className="ads-cards-grid">
          {adsMarketingPillars.map((item, idx) => (
            <div key={idx} className="ads-pillar-card">
              <div className="ads-pillar-badge">{item.badge}</div>
              <h4 className="ads-pillar-title">{item.title}</h4>
              <p className="ads-pillar-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Big Ads & Marketing Screen Slot */}
        <div className="ads-screen-wrapper">
          {/*
            SCREEN IMAGE PLACEHOLDER:
            Supply `src` prop when you have your screenshot:
            <ScreenPlaceholder src="/images/ads-manager-dashboard.png" ... />
          */}
          <ScreenPlaceholder
            slotId="campaigns-ads-marketing-hub"
            title="Paid Ads Manager & Growth Marketing Hub"
            subtitle="Recommended: 1600 × 900px • Meta & Google Grants ROAS, UTM Tracking & Attribution"
            skeletonType="dashboard"
            aspectRatio="16/9"
          />
        </div>

        {/* Multi-Network Ad Coverage Strip */}
        <div className="ads-coverage-strip">
          <div className="strip-title">
            <IconMegaphone size={18} />
            <span>Supported Ad Networks & Channels Managed:</span>
          </div>
          <div className="strip-networks">
            <span className="network-pill">Google Ad Grants ($10k/mo)</span>
            <span className="network-pill">Meta (Facebook & Instagram)</span>
            <span className="network-pill">TikTok Video Appeals</span>
            <span className="network-pill">YouTube TrueView Giving</span>
            <span className="network-pill">LinkedIn CSR Outreach</span>
            <span className="network-pill">Buffer Multi-Post AI</span>
          </div>
          <button onClick={onOpenDemo} className="btn btn-primary btn-sm strip-cta-btn">
            Scale Donor Acquisition <IconArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default AdsMarketingSection;
