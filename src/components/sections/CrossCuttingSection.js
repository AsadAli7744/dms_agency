import React from 'react';
import './CrossCuttingSection.css';
import SectionHeader from '../common/SectionHeader';
import { 
  IconMail, 
  IconPhone, 
  IconCreditCard, 
  IconMapPin, 
  IconRefreshCw, 
  IconShield, 
  IconUsers, 
  IconFileCheck 
} from '../common/Icons';

const platformPillars = [
  {
    icon: IconMail,
    title: 'Automated Email Engine',
    desc: 'Custom HTML receipts, recurring payment reminders, campaign digests, and bulk donor email blasts with open/click tracking.'
  },
  {
    icon: IconPhone,
    title: 'WhatsApp Automation',
    desc: 'Instant delivery of payment links, thank-you video clips, recurring subscription reminders, and CRM logged activities.'
  },
  {
    icon: IconCreditCard,
    title: '6+ Payment Gateways',
    desc: 'Seamless out-of-the-box support for Meezan, Stripe, PayFast, Blinq, Bank Alfalah, and JazzCash with auto-retry on failure.'
  },
  {
    icon: IconMapPin,
    title: 'GPS Geofencing',
    desc: 'Coordinate registration, relocation tracking, and enforced on-site radius validation during cash collection runs.'
  },
  {
    icon: IconRefreshCw,
    title: 'Offline Field Batch Sync',
    desc: 'Enables mobile field agents to register donors, record cash collections, and log visits without active cellular connectivity.'
  },
  {
    icon: IconShield,
    title: 'Fine-Grained Permissions',
    desc: 'Modular access gates across fundraising, finance reconciliation, box management, and beneficiary welfare rosters.'
  },
  {
    icon: IconUsers,
    title: 'Reporting Hierarchy',
    desc: 'Multi-level org charts and manager graphs for regional fundraising teams with role-scoped portfolio rollups.'
  },
  {
    icon: IconFileCheck,
    title: 'Shariah Audit Ledgers',
    desc: 'Strict segregation and audit-ready tracking across Zakat, Sadqa, Fitrana, In-Kind, and General donation pools.'
  }
];

const CrossCuttingSection = () => {
  return (
    <section className="section-wrapper bg-white">
      <div className="container">
        <SectionHeader
          badge="Enterprise Infrastructure"
          badgeType="emerald"
          title="Bank-Grade Security, High-Availability &"
          titleHighlight="Cross-Cutting Architecture"
          subtitle="Built from the ground up to support regional charity networks, hospitals, and welfare institutions handling billions in philanthropic transactions."
        />

        <div className="pillars-grid">
          {platformPillars.map((item, idx) => {
            const PillarIcon = item.icon;
            return (
              <div key={idx} className="pillar-card">
                <div className="pillar-icon-box">
                  <PillarIcon size={22} />
                </div>
                <h4 className="pillar-title">{item.title}</h4>
                <p className="pillar-desc">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CrossCuttingSection;
