import React from 'react';
import './ReconciliationSection.css';
import SectionHeader from '../common/SectionHeader';
import ScreenPlaceholder from '../common/ScreenPlaceholder';
import { IconArrowRight, IconSparkles } from '../common/Icons';

const reconSteps = [
  {
    step: '01',
    title: 'Bank Statement Auto-Ingestion',
    desc: 'Direct parsers for Meezan Bank (CSV) and Faysal Bank (Excel). Smart parsing matches wire references and amounts to pending donation rows automatically.'
  },
  {
    step: '02',
    title: '4-Tier Aging Buckets',
    desc: 'Categorize pending receipts into risk buckets: 0–3 Days, 4–7 Days, 8–15 Days, and >15 Days to prevent unverified cash or stalled bank wires from slipping through.'
  },
  {
    step: '03',
    title: 'Channel-Specific Workbenches',
    desc: 'Dedicated workbench tabs for Offline Cash, Donation Boxes, Recurring Debits, and In-Kind donations with role-scoped access control.'
  },
  {
    step: '04',
    title: 'One-Click Bulk Verification',
    desc: 'Review receipt attachments, match bank transaction IDs, and approve hundreds of collections in a single click with immutable audit logs.'
  }
];

const ReconciliationSection = ({ onOpenDemo }) => {
  return (
    <section id="reconciliation" className="section-wrapper bg-subtle">
      <div className="container">
        <SectionHeader
          badge="Financial Operations"
          badgeType="blue"
          title="Automated Bank Statement Matching &"
          titleHighlight="Reconciliation Workbench"
          subtitle="Say goodbye to manual reconciliation spreadsheets. Ingest Meezan and Faysal bank statements directly, match gift references, and maintain an audit-proof financial ledger."
        />

        {/* 4 Process Step Cards */}
        <div className="recon-process-grid">
          {reconSteps.map((item, idx) => (
            <div key={idx} className="recon-step-card">
              <div className="recon-step-number">{item.step}</div>
              <h4 className="recon-step-title">{item.title}</h4>
              <p className="recon-step-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Screen Placeholder for Reconciliation Desk */}
        <div className="recon-screen-container">
          {/*
            SCREEN IMAGE PLACEHOLDER:
            Set `src` prop to display your screenshot:
            <ScreenPlaceholder src="/images/recon-workbench.png" ... />
          */}
          <ScreenPlaceholder
            slotId="reconciliation-desk-workbench"
            title="Reconciliation Desk & Statement Auto-Matcher"
            subtitle="Recommended: 1600 × 900px • 4 Aging Buckets (0-3, 4-7, 8-15, >15 Days) & Bank Wire Ingestion"
            skeletonType="table"
            aspectRatio="16/9"
          />
        </div>

        {/* Bottom Callout Bar */}
        <div className="recon-bottom-bar">
          <div className="recon-bar-left">
            <span className="recon-badge">
              <IconSparkles size={14} /> Audit Ready
            </span>
            <span className="recon-bar-text">
              Looking for a custom parser for Habib Bank, Standard Chartered, or Alfalah? Our agency builds bespoke banking adapters.
            </span>
          </div>
          <button onClick={onOpenDemo} className="btn btn-primary btn-sm">
            Request Banking Demo <IconArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ReconciliationSection;
