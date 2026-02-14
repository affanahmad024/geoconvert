export interface TierInfo {
  id: 'free' | 'basic' | 'pro' | 'premium';
  name: string;
  monthlyPrice: number;
  annualPrice: number;
  rowLimit: number | null; // null = unlimited
  maxFileSize: string;
  mapPreviewPoints: number;
  dataRetention: string;
  historyLimit: number | null;
  supportLevel: string;
  features: string[];
  notIncluded: string[];
  cta: string;
  popular?: boolean;
}

export const TIERS: TierInfo[] = [
  {
    id: 'free',
    name: 'Free',
    monthlyPrice: 0,
    annualPrice: 0,
    rowLimit: 100,
    maxFileSize: '5 MB',
    mapPreviewPoints: 5,
    dataRetention: '24 hours',
    historyLimit: 5,
    supportLevel: '48-72h email',
    features: [
      'CSV file upload',
      '6,000+ EPSG systems',
      'Basic transformation',
      'DMS format parsing',
      'Map preview (5 points)',
      'Email support',
    ],
    notIncluded: [
      'Excel files',
      'API access',
      'Priority processing',
      'Custom projections',
      'Team collaboration',
    ],
    cta: 'Get Started Free',
  },
  {
    id: 'basic',
    name: 'Basic',
    monthlyPrice: 20,
    annualPrice: 200,
    rowLimit: 1000,
    maxFileSize: '25 MB',
    mapPreviewPoints: 10,
    dataRetention: '7 days',
    historyLimit: 20,
    supportLevel: '24-48h email',
    features: [
      'Everything in Free',
      'CSV & Excel (XLSX, XLS)',
      'Map preview (10 points)',
      '7-day data retention',
      '20 conversion history',
      'Usage reports',
    ],
    notIncluded: [
      'API access',
      'Custom projections',
      'Priority support',
      'Team accounts',
    ],
    cta: 'Start 7-Day Trial',
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 50,
    annualPrice: 500,
    rowLimit: 2500,
    maxFileSize: '50 MB',
    mapPreviewPoints: 25,
    dataRetention: '30 days',
    historyLimit: 50,
    supportLevel: '12-24h email',
    popular: true,
    features: [
      'Everything in Basic',
      'CSV, Excel & GeoJSON',
      'Map preview (25 points)',
      '30-day data retention',
      'REST API (100 calls/day)',
      'Custom CRS (WKT/PROJ)',
      'Team: up to 3 users',
      'Weekly analytics',
    ],
    notIncluded: [
      'Unlimited API calls',
      'Phone support',
      'Large teams (10+)',
    ],
    cta: 'Start 14-Day Trial',
  },
  {
    id: 'premium',
    name: 'Premium',
    monthlyPrice: 100,
    annualPrice: 1000,
    rowLimit: null,
    maxFileSize: '100 MB',
    mapPreviewPoints: 100,
    dataRetention: '90 days',
    historyLimit: null,
    supportLevel: '4h priority + phone',
    features: [
      'Everything in Pro',
      'Unlimited rows',
      'Unlimited API calls',
      'Map preview (100 points)',
      '90-day data retention',
      'Batch job queue',
      'Webhooks',
      'Team: up to 10 users',
      'Role-based permissions',
      'White-label option',
      '99.9% SLA guarantee',
      'Dedicated account manager',
    ],
    notIncluded: [
      'On-premise deployment',
      'Source code access',
    ],
    cta: 'Contact Sales',
  },
];

export function getTierById(id: string): TierInfo | undefined {
  return TIERS.find(t => t.id === id);
}
