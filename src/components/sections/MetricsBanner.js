import React from 'react';
import './MetricsBanner.css';

const metrics = [
  {
    value: '$140M+',
    label: 'Philanthropic Funds Processed',
    detail: 'Across Zakat, Sadqa & Corporate CSR'
  },
  {
    value: '99.8%',
    label: 'Bank Statement Auto-Match Rate',
    detail: 'Meezan CSV & Faysal Excel direct ingestion'
  },
  {
    value: '2,500+',
    label: 'GPS-Verified Field Units',
    detail: 'Shops & Mosques with geofence audit'
  },
  {
    value: '6+ Gateways',
    label: 'Omnichannel Checkout Integrations',
    detail: 'Meezan, Stripe, PayFast, Blinq & Wallets'
  }
];

const MetricsBanner = () => {
  return (
    <section className="metrics-banner-section">
      <div className="container">
        <div className="metrics-grid">
          {metrics.map((item, idx) => (
            <div key={idx} className="metric-card">
              <div className="metric-value text-gradient-emerald">{item.value}</div>
              <div className="metric-label">{item.label}</div>
              <div className="metric-detail">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetricsBanner;
