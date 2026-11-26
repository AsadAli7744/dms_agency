// DMS Agency Data Content & SEO Metadata
export const dmsModules = [
  {
    id: 'crm',
    name: 'Donor CRM & Stewardship',
    badge: 'Core Engine',
    tagline: 'Individual, Corporate CSR & 9-Stage Donor Cultivation Pipeline',
    description: 'Centralize every donor touchpoint across online and offline channels. Segment by capacity, track multi-POC corporate hierarchies, and guide every relationship from initial lead to lifelong major philanthropist.',
    features: [
      {
        title: 'Individual Donors (Online & Offline)',
        desc: 'Separate registries with UTM attribution, capacity scoring, city filters, nested donation histories, and bulk Email/WhatsApp outreach.'
      },
      {
        title: 'Corporate CSR & Multi-POC Hierarchy',
        desc: 'Manage organizational trees, branch affiliations, and nested contacts (CEO, CFO, CSR Head, Branch Manager) with consolidated corporate ledgers.'
      },
      {
        title: '9-Stage Stewardship Pipeline',
        desc: 'Lead → Prospect → Cultivation → Ask → Pledge → Donor → Major Donor → Lapsed → Stewardship with daily assignee reminder digests.'
      },
      {
        title: 'Donor Relationship Management',
        desc: 'Log calls, meetings, WhatsApp chats, proposals, and thank-yous. Dynamic donor journey timeline with response tracking and next follow-up dates.'
      },
      {
        title: 'Volunteer Registry & Onboarding',
        desc: 'Volunteer application workflows, CV screening, skill tagging, city availability, and approved/pending lifecycle states.'
      }
    ],
    screenSlot: 'donor-crm-pipeline',
    screenTitle: 'Donor CRM Pipeline & Profile View',
    screenSubtitle: '1280 × 720px • Pipeline Stages & Nested Gift History',
    skeletonType: 'pipeline'
  },
  {
    id: 'web-studio',
    name: 'NGO Web Studio & CMS',
    badge: 'New • Web Presence',
    tagline: 'Modern NGO Website Creation, Real-Time Content Upgrading & Appeal Slugs',
    description: 'Launch stunning, fast, mobile-first websites tailored for charities and trusts. Empower non-technical teams to publish emergency appeals, update beneficiary stories, manage hero banners, and embed instant checkout widgets.',
    features: [
      {
        title: 'Modern No-Code NGO Website Builder',
        desc: 'Pre-designed high-converting philanthropy templates: Home hero slides, organization mission, impact counters, and annual reports with zero coding.'
      },
      {
        title: 'Rapid Cause Appeal Pages & Public Slugs',
        desc: 'Spin up dedicated public cause pages in minutes (Medical, Education, Ration, Emergency Relief) with live funding targets and impact metrics.'
      },
      {
        title: 'Dynamic Content Upgrading & Media Center',
        desc: 'Publish press releases, field dispatch photos, video testimonials, and audit reports through an intuitive drag-and-drop NGO CMS.'
      },
      {
        title: 'Embeddable High-Converting Donation Widgets',
        desc: 'Instant checkout widgets embeddable on any external site or subdomain with multi-currency, recurring toggles, and Zakat/Sadqa selectors.'
      },
      {
        title: 'Full Website Maintenance & Speed Optimization',
        desc: 'Managed cloud hosting, automatic SSL encryption, daily backups, 99.9% uptime SLA, and automated CDN caching for heavy donation traffic.'
      }
    ],
    screenSlot: 'ngo-website-builder-cms',
    screenTitle: 'NGO Visual Web Studio & CMS Editor',
    screenSubtitle: '1600 × 900px • Visual Page Builder & Dynamic Cause Editor',
    skeletonType: 'dashboard'
  },
  {
    id: 'ads-marketing',
    name: 'Campaigns & Ads Marketing',
    badge: 'Growth Engine',
    tagline: 'Paid Ads Management, Google Ad Grants & Multi-Channel Donor Acquisition',
    description: 'Scale your charitable reach with expert donor acquisition campaigns across Meta (Facebook & Instagram), Google Ad Grants ($10,000/mo non-profit grant), TikTok, and automated multi-platform social broadcasting.',
    features: [
      {
        title: 'Google Ad Grants ($10,000/month Non-Profit Grant)',
        desc: 'We secure, optimize, and maintain your $10k/month Google Search grant to capture high-intent donors searching for Zakat, Sadqa, and emergency relief.'
      },
      {
        title: 'Meta & TikTok Paid Ad Handling',
        desc: 'High-converting video and carousel ads on Facebook, Instagram, and TikTok targeting diaspora and local philanthropic communities.'
      },
      {
        title: 'Seasonal Philanthropy Blitz (Ramadan & Qurbani)',
        desc: 'End-to-end strategic campaign orchestration for peak giving seasons with countdown triggers, daily giving clubs, and instant WhatsApp retargeting.'
      },
      {
        title: 'End-to-End UTM Attribution & ROAS Tracking',
        desc: 'Track every dollar of ad spend directly to completed donations in your DMS Hub. Calculate exact Cost Per Acquired Donor (CPAD) and return on ad spend.'
      },
      {
        title: 'Buffer Multi-Network Social Publishing',
        desc: 'Schedule and syndicate appeal posts across TikTok, Instagram, Facebook, LinkedIn, and Threads with built-in AI copywriting assistance.'
      }
    ],
    screenSlot: 'campaigns-ads-marketing-hub',
    screenTitle: 'Paid Ads Manager & Social Growth Hub',
    screenSubtitle: '1600 × 900px • Meta & Google Grants ROAS Dashboard',
    skeletonType: 'dashboard'
  },
  {
    id: 'donations',
    name: 'Donations Hub',
    badge: 'Omnichannel',
    tagline: 'Multi-Gateway Online Gifts, Offline Cash, Pledges & Recurring Giving',
    description: 'Process Zakat, Sadqa, and General donations seamlessly across 6+ payment gateways, bank transfers, cash pickups, and automated recurring subscription intervals.',
    features: [
      {
        title: 'Multi-Gateway Online Checkout',
        desc: 'Native integrations for Meezan Bank, Blinq, PayFast, Stripe, Bank Alfalah, and JazzCash with real-time webhooks and failure retry logic.'
      },
      {
        title: 'Zakat & Sadqa Compliance',
        desc: 'Strict fund type segregation (Zakat / Sadqa / General) with custom Shariah-compliant digital receipts and donor tax exemption statements.'
      },
      {
        title: 'Offline Donation Desk',
        desc: 'Capture cash, cheques, bank wires, and in-kind contributions with field batch sync and automatic donor CRM linking.'
      },
      {
        title: 'Pledge Management & Public APIs',
        desc: 'Capture event pledges and campaign commitments with public form APIs, status tracking, and automated fulfillment reminder sequences.'
      },
      {
        title: 'Automated Recurring Subscriptions',
        desc: 'Daily, weekly, monthly, and annual subscription cycles with automated link delivery, installment ledgers, and past-due dunning alerts.'
      }
    ],
    screenSlot: 'donations-hub-overview',
    screenTitle: 'Donations Hub & Gateway Management',
    screenSubtitle: '1280 × 720px • Multi-Gateway Ledger & Zakat Slips',
    skeletonType: 'table'
  },
  {
    id: 'field-boxes',
    name: 'Field Collections (Boxes)',
    badge: 'Hardware & GPS',
    tagline: 'Donation Boxes, Mosque Collection Units & Field Agent Mobile Console',
    description: 'Transform physical cash collection with complete GPS accountability. Track physical donation boxes in shops and mosques, verify agent radius on-site, and log collections with photographic evidence.',
    features: [
      {
        title: 'Collection Unit Lifecycle',
        desc: 'Monitor boxes and mosque units: active, inactive, removed, broken, SNR (Safe Not Reached), or misplaced with unique key and lock serial numbers.'
      },
      {
        title: 'GPS Registration & Geofence Audit',
        desc: 'Register physical GPS coordinates, track relocation histories, and enforce on-site agent radius checks during cash collection.'
      },
      {
        title: 'Collection Audit & Photo Proof',
        desc: 'Field agents log collections with bag seals, counter signatures, and photo uploads. Workflow: Pending → Verified → Bank Deposited.'
      },
      {
        title: 'Field Agent Mobile Console',
        desc: 'Optimized touch console showing route maps, due/overdue boxes, pending cash balances in transit, and collection submission forms.'
      }
    ],
    screenSlot: 'field-boxes-gps',
    screenTitle: 'Donation Box GPS Map & Field Console',
    screenSubtitle: '1280 × 720px • Route Mapping & Geofence Radius',
    skeletonType: 'map'
  },
  {
    id: 'reconciliation',
    name: 'Financial Reconciliation',
    badge: 'Audit & Banking',
    tagline: 'Automated Bank Statement Matching & Multi-Channel Recon Workbench',
    description: 'Eliminate manual spreadsheet nightmares. Import Meezan CSV and Faysal Excel statements directly, match records into donation rows, and reconcile offline, box, and recurring gifts by age buckets.',
    features: [
      {
        title: 'Bank Statement Auto-Matching',
        desc: 'Direct parsers for Meezan Bank (CSV) and Faysal Bank (Excel). Smart transaction reference algorithms auto-match wires into donation entries.'
      },
      {
        title: 'Aging Buckets & Risk Workbench',
        desc: 'Triage pending collections by age brackets (0–3, 4–7, 8–15, >15 days) across Offline, Donation Box, Recurring, and In-Kind channels.'
      },
      {
        title: 'One-Click Bulk Verification',
        desc: 'Role-scoped finance officers review receipt attachments and approve or reject transactions in bulk with complete immutable audit logs.'
      },
      {
        title: 'Channel KPIs & Discrepancy Desk',
        desc: 'Live breakdown of unverified collections, cash in transit, gateway discrepancies, and one-click financial audit export to Excel.'
      }
    ],
    screenSlot: 'reconciliation-workbench',
    screenTitle: 'Reconciliation Workbench & Statement Parser',
    screenSubtitle: '1280 × 720px • Aging Buckets & Bank Matching',
    skeletonType: 'table'
  },
  {
    id: 'welfare-aid',
    name: 'Charity & Aid (Add-on)',
    badge: 'Beneficiary Welfare',
    tagline: 'End-to-End Beneficiary Registry, Vulnerability Scoring & Aid Delivery',
    description: 'An integrated welfare system for humanitarian agencies that manage both donor fundraising and beneficiary aid delivery within the same unified database.',
    features: [
      {
        title: 'Welfare Application Pipeline',
        desc: 'Three-stage pipeline: Data Entry → Field Verification → Multi-level Committee Approvals with household income assessments.'
      },
      {
        title: 'Vulnerability Scoring & Documents',
        desc: 'Configurable poverty scoring metrics, CNIC / ID document uploads, household dependency ratios, and disability indicators.'
      },
      {
        title: 'Consent & Biometric Authentication',
        desc: 'Digital consent forms, thumbprint/fingerprint capture, and strict Shariah Zakat-eligibility verification before disbursement.'
      },
      {
        title: 'Multi-Mode Aid Disbursements',
        desc: 'Track disbursements across direct bank wires, cash handovers, in-kind ration packages, and digital merchant vouchers.'
      }
    ],
    screenSlot: 'welfare-aid-pipeline',
    screenTitle: 'Beneficiary Aid & Vulnerability Registry',
    screenSubtitle: '1280 × 720px • Household Scoring & Disbursement',
    skeletonType: 'dashboard'
  }
];

export const geographicMasterData = {
  title: '7-Tier Geographic Master Scoping',
  subtitle: 'Powering territory-based donor allocation, box route management, and role-based data security.',
  tiers: [
    { level: '1', name: 'Country', desc: 'Global or national jurisdiction' },
    { level: '2', name: 'Region', desc: 'Provinces / States (e.g. Punjab, Sindh, KPK)' },
    { level: '3', name: 'Sub-Region', desc: 'Regional administrative divisions' },
    { level: '4', name: 'District', desc: 'District administrative bounds' },
    { level: '5', name: 'Tehsil / Sub-District', desc: 'Tehsil level clusters' },
    { level: '6', name: 'City & Coordinates', desc: 'City centroids with lat/lng geo-tagging' },
    { level: '7', name: 'Field Routes', desc: 'Typed collection routes assigned to field officers' }
  ]
};

export const webStudioPillars = [
  {
    title: 'Custom Branded NGO Websites',
    desc: 'Bespoke, responsive websites built specifically for charity foundations, trusts, and welfare clinics. Optimized for high donor conversion, accessibility, and speed.'
  },
  {
    title: 'Dynamic Content Upgrading & News',
    desc: 'Keep your supporters updated with zero engineering effort. Publish real-time emergency appeals, project milestones, video galleries, and audited accounts in seconds.'
  },
  {
    title: 'Instant Donation Slugs & Checkouts',
    desc: 'Create beautiful standalone project landing pages (e.g. yourngo.org/ramadan-2026) with embedded Zakat calculators, recurring toggles, and multi-gateway checkouts.'
  },
  {
    title: 'Full Technical Care & Hosting',
    desc: 'We handle server maintenance, continuous security patches, daily backups, DDoS mitigation, and speed optimization so you focus purely on humanitarian impact.'
  }
];

export const adsMarketingPillars = [
  {
    badge: 'Grant Management',
    title: 'Google Ad Grants Management',
    desc: 'Unlock and maximize $10,000 every single month in free search advertising from Google. Target high-intent donors searching for Zakat, Sadqa, and emergency relief.'
  },
  {
    badge: 'Paid Social Media',
    title: 'Meta (FB/IG) & TikTok Paid Ads',
    desc: 'Full-service creative production, audience segmentation (overseas diaspora & domestic philanthropists), A/B copy testing, and video appeal editing.'
  },
  {
    badge: 'Seasonal Blitz',
    title: 'Ramadan, Zakat & Qurbani Blitzes',
    desc: 'Comprehensive multi-phase seasonal campaigns: Warm-up phase, peak giving night boosts, daily automated giving sequences, and instant WhatsApp follow-ups.'
  },
  {
    badge: 'ROAS & UTM Analytics',
    title: 'Full-Funnel DMS Attribution',
    desc: 'Direct pixel and server-side CAPI tracking mapped into your DMS Hub. See the exact return on ad spend and Cost Per Acquired Donor (CPAD) in real-time.'
  }
];

export const pricingTiers = [
  {
    id: 'donor-crm',
    name: 'Donor CRM Foundation',
    badge: 'Starter',
    price: '$149',
    period: '/month',
    desc: 'Ideal for growing charities & trusts seeking professional donor records, pipeline stewardship, and volunteer management.',
    features: [
      'Individual & Corporate CSR Registries',
      '9-Stage Stewardship Cultivation Pipeline',
      'Multi-POC Corporate Contact Trees',
      'Volunteer Registry & CV Workflow',
      'Follow-up Reminders (Today, Overdue, Upcoming)',
      'Basic Email & WhatsApp Template Messaging',
      'Standard Donor History & Profile Exports'
    ],
    ctaText: 'Start CRM Foundation',
    highlighted: false
  },
  {
    id: 'donations-field-ops',
    name: 'Donations & Field Ops Suite',
    badge: 'Most Popular',
    price: '$299',
    period: '/month',
    desc: 'The complete operational engine for active fundraising organizations operating online gifts and physical collection boxes.',
    features: [
      'Everything in Donor CRM Foundation',
      'Multi-Gateway Hub (Meezan, Stripe, PayFast, Blinq, JazzCash)',
      'Zakat, Sadqa & General Fund Categorization',
      'Donation Boxes & Mosque Units GPS Tracking',
      'Field Agent Mobile Console & Photo Receipts',
      'Recurring Giving & Subscription Billing',
      '7-Tier Geographic Master & Route Scoping',
      'Campaign & Cause Appeal Public Landing Pages'
    ],
    ctaText: 'Deploy Ops Suite',
    highlighted: true
  },
  {
    id: 'enterprise-erp',
    name: 'Enterprise Philanthropy & Growth ERP',
    badge: 'Full Agency Suite',
    price: '$499',
    period: '/month',
    desc: 'Mission-critical operations including automated bank statement reconciliation, NGO Website CMS, and Ad Campaign handling.',
    features: [
      'Everything in Donations & Field Ops Suite',
      'Reconciliation Workbench with 4 Age Buckets',
      'Meezan (CSV) & Faysal (Excel) Auto-Statement Matcher',
      'Modern NGO Website Creation & Visual CMS Builder',
      'Google Ad Grants ($10k/mo) & Paid Ads Handling',
      'Charity & Beneficiary Welfare Add-on Included',
      'Vulnerability Scoring & Biometric Consent Logs',
      'Dedicated Account Manager & Growth Strategist'
    ],
    ctaText: 'Contact Enterprise Sales',
    highlighted: false
  }
];

export const faqList = [
  {
    question: 'What makes this Donor CRM different from generic commercial CRMs?',
    answer: 'General business CRMs are built for enterprise sales funnels. Our Donor CRM is purpose-engineered for philanthropic organizations: it handles Zakat and Sadqa fund allocations, 9-stage donor stewardship cultivation, multi-POC corporate CSR hierarchies, volunteer onboarding, physical donation box GPS audits, and direct bank statement matching (Meezan CSV & Faysal Excel) out of the box.'
  },
  {
    question: 'Can we customize the 9-stage Donor CRM pipeline?',
    answer: 'Absolutely. While the default pipeline (Lead → Prospect → Cultivation → Ask → Pledge → Donor → Major Donor → Lapsed → Stewardship) follows international non-profit fundraising standards, your agency administrators can configure custom stages, required checklist items, and automated daily email digests.'
  },
  {
    question: 'Can you build and manage our complete NGO website from scratch?',
    answer: 'Yes! Our NGO Web Studio creates modern, accessible, mobile-first websites tailored specifically for charities. We handle initial branding, copy, donation checkout integration, hosting, SSL, daily backups, and continuous content upgrading whenever you have new projects, field updates, or annual reports.'
  },
  {
    question: 'How do you handle Google Ad Grants ($10,000/month) for Non-Profits?',
    answer: 'We assist eligible non-profit organizations in applying for, securing, and maintaining the Google for Nonprofits program. Our certified search marketing team builds compliant search campaigns, manages keywords, maintains required quality scores (CTR above 5%), and drives high-intent philanthropic traffic directly to your donation appeals.'
  },
  {
    question: 'How does paid advertising (Meta, TikTok) connect to the Donor CRM?',
    answer: 'We integrate Meta Pixel, Conversion API (CAPI), and UTM parameters directly with the DMS Donations Hub. When a supporter clicks an ad on Instagram or Facebook and completes a donation, the system records the exact campaign source, ad set, and creative in their donor profile, calculating precise Return On Ad Spend (ROAS).'
  },
  {
    question: 'How does the DMS handle Shariah compliance for Zakat and Sadqa?',
    answer: 'The system enforces strict fund segregation from donation checkout through disbursement. Donors can earmark gifts as Zakat, Sadqa, Fitrana, or General funds. Our automated digital receipt generator produces Shariah-compliant certificates with exact fund allocations and tax-exemption credentials.'
  },
  {
    question: 'How does the Donation Box GPS verification work in the field?',
    answer: 'Every physical donation box or mosque unit is registered with its exact GPS coordinates, route number, and physical lock serials. When field agents arrive to collect cash, the Field Agent Console checks their real-time device location against the registered geofence radius. Agents submit bag seal numbers and photo receipts before the collection is recorded.'
  },
  {
    question: 'Which banks are supported for automated bank statement reconciliation?',
    answer: 'The Reconciliation Workbench includes native statement parsers for Meezan Bank (CSV export) and Faysal Bank (Excel sheets). The system extracts transaction dates, reference IDs, and amounts, automatically matching them with pending donation entries into 4 distinct aging buckets (0–3, 4–7, 8–15, >15 days).'
  },
  {
    question: 'Can field collectors work offline in areas with poor mobile signals?',
    answer: 'Yes! The Field Agent Console includes offline batch synchronization. Collectors can record physical collections, log interactions, and store photo receipts locally on their mobile devices. Once a mobile data or Wi-Fi connection is detected, all entries synchronize safely with conflict resolution.'
  }
];
