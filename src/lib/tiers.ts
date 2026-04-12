export interface TierInfo {
  id: 'free' | 'basic' | 'pro' | 'premium';
  name: string;
  monthlyPrice: number;
  rowLimit: number | null; // null = unlimited
  tagline: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

const ALL_FEATURES = [
  'CSV, Excel & GeoJSON upload',
  '6,000+ coordinate systems (EPSG)',
  'Custom CRS (WKT / PROJ strings)',
  'Interactive map preview',
  'Conversion history',
  'REST API access',
  'DMS & decimal degree parsing',
];

export const TIERS: TierInfo[] = [
  {
    id: 'free',
    name: 'Free',
    monthlyPrice: 0,
    rowLimit: 500,
    tagline: 'Perfect for trying GeoConvert',
    features: ALL_FEATURES,
    cta: 'Get Started Free',
  },
  {
    id: 'basic',
    name: 'Basic',
    monthlyPrice: 299,
    rowLimit: 10_000,
    tagline: 'Small & occasional projects',
    features: ALL_FEATURES,
    cta: 'Upgrade to Basic',
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 999,
    rowLimit: 100_000,
    tagline: 'Regular professional workflows',
    popular: true,
    features: ALL_FEATURES,
    cta: 'Upgrade to Pro',
  },
  {
    id: 'premium',
    name: 'Premium',
    monthlyPrice: 2999,
    rowLimit: null,
    tagline: 'Heavy use, no limits',
    features: ALL_FEATURES,
    cta: 'Upgrade to Premium',
  },
];

export function getTierById(id: string): TierInfo | undefined {
  return TIERS.find(t => t.id === id);
}
