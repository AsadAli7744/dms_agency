import React from 'react';
import './WebStudioSection.css';
import SectionHeader from '../common/SectionHeader';
import ScreenPlaceholder from '../common/ScreenPlaceholder';
import { webStudioPillars } from '../../data/dmsContent';
import { IconGlobe, IconSparkles, IconArrowRight } from '../common/Icons';

const WebStudioSection = ({ onOpenDemo }) => {
  return (
    <section id="web-studio" className="section-wrapper bg-white">
      <div className="container">
        <SectionHeader
          badge="Web Presence & CMS Studio"
          badgeType="emerald"
          title="Modern Website Creation, Handling &"
          titleHighlight="Content Upgrading for NGOs"
          subtitle="Empower your charity foundation with an ultra-fast, mobile-first website, dynamic cause appeal slugs, live donation meters, and zero-code content publishing."
        />

        {/* 4 Feature Columns */}
        <div className="webstudio-features-grid">
          {webStudioPillars.map((item, idx) => (
            <div key={idx} className="webstudio-feature-card">
              <div className="webstudio-feature-icon">
                <IconGlobe size={22} />
              </div>
              <h4 className="webstudio-feature-title">{item.title}</h4>
              <p className="webstudio-feature-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Big Screen Mockup Frame */}
        <div className="webstudio-screen-wrap">
          {/*
            SCREEN IMAGE PLACEHOLDER:
            Supply `src` prop whenever screenshot is ready:
            <ScreenPlaceholder src="/images/ngo-cms-builder.png" ... />
          */}
          <ScreenPlaceholder
            slotId="ngo-website-builder-cms"
            title="NGO Visual Web Studio & Content Upgrading CMS"
            subtitle="Recommended: 1600 × 900px • Visual Page Editor, Live Slugs & Media Center"
            skeletonType="dashboard"
            aspectRatio="16/9"
          />
        </div>

        {/* Interactive Capability Callout */}
        <div className="webstudio-bottom-banner">
          <div className="webstudio-banner-content">
            <span className="badge badge-emerald">
              <IconSparkles size={14} /> Full Technical Stewardship
            </span>
            <h4 className="webstudio-banner-title">Need your current NGO website redesigned or upgraded?</h4>
            <p className="webstudio-banner-text">
              Our team migrates existing legacy websites, connects your domain, integrates all Pakistani & international payment gateways, and keeps your content fresh 365 days a year.
            </p>
          </div>
          <div className="webstudio-banner-action">
            <button onClick={onOpenDemo} className="btn btn-primary btn-md">
              Request Free Website Audit & Demo <IconArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WebStudioSection;
