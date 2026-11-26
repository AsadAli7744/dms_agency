import React from 'react';
import './SectionHeader.css';

const SectionHeader = ({
  badge,
  badgeType = 'emerald',
  title,
  titleHighlight,
  subtitle,
  align = 'center',
  maxWidth = '760px',
  className = ''
}) => {
  return (
    <div 
      className={`section-header text-${align} ${className}`}
      style={{ maxWidth, margin: align === 'center' ? '0 auto 48px' : '0 0 36px' }}
    >
      {badge && (
        <div className="section-header-badge-wrapper">
          <span className={`badge badge-${badgeType}`}>{badge}</span>
        </div>
      )}
      <h2 className="section-header-title">
        {title}{' '}
        {titleHighlight && (
          <span className="text-gradient-emerald">{titleHighlight}</span>
        )}
      </h2>
      {subtitle && <p className="section-header-subtitle">{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;
