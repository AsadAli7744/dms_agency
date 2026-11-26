import React, { useState } from 'react';
import './FaqSection.css';
import SectionHeader from '../common/SectionHeader';
import { faqList } from '../../data/dmsContent';
import { IconChevronDown, IconChevronUp, IconHelpCircle } from '../common/Icons';

const FaqSection = ({ onOpenDemo }) => {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (idx) => {
    setOpenIdx(openIdx === idx ? -1 : idx);
  };

  return (
    <section id="faq" className="section-wrapper bg-white">
      <div className="container">
        <SectionHeader
          badge="Frequently Asked Questions"
          badgeType="emerald"
          title="Everything You Need to Know About"
          titleHighlight="DMS Agency Implementation"
          subtitle="Explore how our platform integrates with your existing payment gateways, physical collection routes, and bank accounts."
        />

        <div className="faq-accordion-wrapper">
          {faqList.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={idx} className={`faq-card ${isOpen ? 'active' : ''}`}>
                <button
                  className="faq-question-btn"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-q-text">{item.question}</span>
                  <span className="faq-icon-arrow">
                    {isOpen ? <IconChevronUp size={20} /> : <IconChevronDown size={20} />}
                  </span>
                </button>
                {isOpen && (
                  <div className="faq-answer-panel animate-fade-in">
                    <p className="faq-answer-text">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="faq-footer-notice">
          <IconHelpCircle size={20} className="notice-icon" />
          <span>Have specific technical or Shariah compliance questions?</span>
          <button onClick={onOpenDemo} className="btn-link-action">
            Speak with an ERP Specialist
          </button>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
