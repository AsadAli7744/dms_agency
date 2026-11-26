import React, { useState } from 'react';
import './ModulesShowcase.css';
import SectionHeader from '../common/SectionHeader';
import ScreenPlaceholder from '../common/ScreenPlaceholder';
import { dmsModules } from '../../data/dmsContent';
import { 
  IconUsers, 
  IconCreditCard, 
  IconBox, 
  IconRefreshCw, 
  IconMegaphone, 
  IconHeart, 
  IconCheck, 
  IconArrowRight 
} from '../common/Icons';

const iconMap = {
  'crm': IconUsers,
  'donations': IconCreditCard,
  'field-boxes': IconBox,
  'reconciliation': IconRefreshCw,
  'campaigns': IconMegaphone,
  'welfare-aid': IconHeart
};

const ModulesShowcase = ({ onOpenDemo }) => {
  const [activeTab, setActiveTab] = useState('crm');
  const activeModule = dmsModules.find((m) => m.id === activeTab) || dmsModules[0];

  return (
    <section id="modules" className="section-wrapper bg-subtle">
      <div className="container">
        {/* Section Header */}
        <SectionHeader
          badge="Enterprise Modules"
          badgeType="emerald"
          title="Engineered for the Entire"
          titleHighlight="Philanthropic Lifecycle"
          subtitle="From the first donor interaction to online checkout, mosque box collection, and automated bank reconciliation — our unified modules work as one seamless operating system."
        />

        {/* Tab Switcher Pills */}
        <div className="modules-tabs-nav">
          {dmsModules.map((mod) => {
            const TabIcon = iconMap[mod.id] || IconUsers;
            const isActive = activeTab === mod.id;
            return (
              <button
                key={mod.id}
                className={`tab-pill-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveTab(mod.id)}
              >
                <TabIcon size={18} className="tab-pill-icon" />
                <span className="tab-pill-title">{mod.name}</span>
                {mod.badge && <span className="tab-pill-badge">{mod.badge}</span>}
              </button>
            );
          })}
        </div>

        {/* Active Tab Panel Content */}
        <div className="module-panel card-base">
          <div className="module-panel-grid">
            {/* Left: Content & Feature Deep Dive */}
            <div className="module-content-col">
              <div className="module-meta-header">
                <span className="badge badge-emerald">{activeModule.badge}</span>
                <h3 className="module-panel-heading">{activeModule.tagline}</h3>
                <p className="module-panel-desc">{activeModule.description}</p>
              </div>

              <div className="module-features-list">
                {activeModule.features.map((feat, idx) => (
                  <div key={idx} className="feature-item">
                    <div className="feature-check-icon">
                      <IconCheck size={16} />
                    </div>
                    <div className="feature-text-block">
                      <h4 className="feature-title">{feat.title}</h4>
                      <p className="feature-desc">{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="module-cta-row">
                <button onClick={onOpenDemo} className="btn btn-primary btn-md">
                  Explore {activeModule.name} Live <IconArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Right: Screen Placeholder / Image Slot */}
            <div className="module-screen-col">
              <div className="screen-sticky-wrapper">
                {/*
                  SCREEN IMAGE PLACEHOLDER FOR THIS MODULE:
                  Replace or populate the image dynamically by setting `src` prop:
                  e.g. <ScreenPlaceholder src={`/images/${activeModule.screenSlot}.png`} ... />
                */}
                <ScreenPlaceholder
                  slotId={activeModule.screenSlot}
                  title={activeModule.screenTitle}
                  subtitle={activeModule.screenSubtitle}
                  skeletonType={activeModule.skeletonType}
                  aspectRatio="16/10"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModulesShowcase;
