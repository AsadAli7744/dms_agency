import React from 'react';
import './PricingSection.css';
import SectionHeader from '../common/SectionHeader';
import { pricingTiers } from '../../data/dmsContent';
import { IconCheck, IconArrowRight, IconSparkles } from '../common/Icons';

const PricingSection = ({ onOpenDemo }) => {
  return (
    <section id="pricing" className="section-wrapper bg-subtle">
      <div className="container">
        <SectionHeader
          badge="Transparent Packaging"
          badgeType="emerald"
          title="SaaS Packaging Designed for"
          titleHighlight="Every Stage of Philanthropy"
          subtitle="Choose the optimal tier for your foundation. From individual donor stewardship to nationwide GPS donation box monitoring and bank statement automation."
        />

        <div className="pricing-grid">
          {pricingTiers.map((tier) => (
            <div
              key={tier.id}
              className={`pricing-card ${tier.highlighted ? 'highlighted' : ''}`}
            >
              {tier.highlighted && (
                <div className="popular-badge-ribbon">
                  <IconSparkles size={13} /> Recommended by Leading Charities
                </div>
              )}

              <div className="pricing-card-header">
                <span className="badge badge-slate">{tier.badge}</span>
                <h3 className="pricing-tier-name">{tier.name}</h3>
                <p className="pricing-tier-desc">{tier.desc}</p>
                <div className="pricing-price-row">
                  <span className="pricing-amount">{tier.price}</span>
                  <span className="pricing-period">{tier.period}</span>
                </div>
              </div>

              <div className="pricing-features-list">
                <div className="features-headline">Included Capabilities:</div>
                {tier.features.map((feat, idx) => (
                  <div key={idx} className="tier-feature-item">
                    <IconCheck size={16} className="tier-check-icon" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pricing-card-footer">
                <button
                  onClick={onOpenDemo}
                  className={`btn ${tier.highlighted ? 'btn-primary' : 'btn-secondary'} btn-lg`}
                  style={{ width: '100%' }}
                >
                  {tier.ctaText} <IconArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Agency Deployment Box */}
        <div className="agency-custom-box">
          <div className="agency-custom-content">
            <h4 className="agency-custom-title">Are you an NGO network or Government Welfare Agency?</h4>
            <p className="agency-custom-desc">
              We offer bespoke on-premise deployments, custom banking core API connections, dedicated cloud VPC instances, and white-labeled mobile apps for field staff.
            </p>
          </div>
          <button onClick={onOpenDemo} className="btn btn-secondary btn-md">
            Consult Agency Solutions
          </button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
