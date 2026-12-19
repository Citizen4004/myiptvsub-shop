export const FREE_TRIAL_MESSAGE = 'Hello My IPTV Sub,\nI would like to get a free Trial.';
export const FREE_TRIAL_HREF = `https://wa.me/12097559199?text=${encodeURIComponent(FREE_TRIAL_MESSAGE)}`;

export const WHATSAPP_ENQUIRY_MESSAGE = 'Hello My IPTV Sub\ni would like to enquire about the service';
export const WHATSAPP_ENQUIRY_HREF = `https://wa.me/12097559199?text=${encodeURIComponent(WHATSAPP_ENQUIRY_MESSAGE)}`;

/** Normalize an internal path (preserving query/hash) to always end with '/'. */
export function withTrailingSlash(path: string): string {
  if (!path) return '/';
  const [beforeHash, hash] = path.split('#');
  const [pathname, query] = beforeHash.split('?');
  const normalizedPath =
    pathname === '/' || /\.[a-z0-9]+$/i.test(pathname)
      ? pathname
      : `${pathname.replace(/\/+$/, '')}/`;
  const withQuery = query !== undefined ? `${normalizedPath}?${query}` : normalizedPath;
  return hash !== undefined ? `${withQuery}#${hash}` : withQuery;
}

export const SITE = {
  brandName: 'My IPTV Sub',
  domain: 'https://myiptvsub.shop',
  host: 'myiptvsub.shop',
  lang: 'en-US',
  locale: 'en_US',
  country: 'United States',
  currency: 'USD',
  email: 'contact@truwavetv.com',
  phoneDisplay: '+1 (209) 755-9199',
  phoneRaw: '+12097559199',
  phoneHref: WHATSAPP_ENQUIRY_HREF,
  whatsappHref: WHATSAPP_ENQUIRY_HREF,
  freeTrialHref: FREE_TRIAL_HREF,
  logoUrl: 'https://myiptvsub.shop/logo.png',
  ogImage: 'https://myiptvsub.shop/images/hero-living-room.webp',
  description:
    'US-focused 4K IPTV streaming plans with local channels, live sports, movies, and series across 1 to 5 screens. No contract, 24-hour free trial, and 7-day refund window.',
} as const;

export type ServiceTierId = 'standard' | 'premium';
export type PlanDurationId = '1m' | '3m' | '6m' | '12m';

export interface PlanDuration {
  id: PlanDurationId;
  label: string;
  months: number;
  badge?: string;
  badgeStyle?: 'popular' | 'best';
}

export interface PlanPriceEntry {
  price: number;
  priceDisplay: string;
  perMonth: string;
  saveBadge?: string;
}

export interface ServiceTierSpec {
  id: ServiceTierId;
  name: string;
  title: string;
  subtitle: string;
  channelsSummary: string;
  vodSummary: string;
  qualitySummary: string;
  features: string[];
}

export const PLAN_DURATIONS: PlanDuration[] = [
  { id: '1m', label: '1 Month', months: 1 },
  { id: '3m', label: '3 Months', months: 3 },
  { id: '6m', label: '6 Months', months: 6 },
  { id: '12m', label: '12 Months', months: 12, badge: 'BEST VALUE', badgeStyle: 'best' },
];

export const SERVICE_TIERS: Record<ServiceTierId, ServiceTierSpec> = {
  standard: {
    id: 'standard',
    name: 'Standard',
    title: 'Choose Your Standard Plan',
    subtitle: 'Every plan includes everything. The only question is how much you want to save.',
    channelsSummary: '+17K Worldwide Channels',
    vodSummary: '+100K Movies and TV Shows',
    qualitySummary: 'FHD & HD Channels',
    features: [
      '+17K Worldwide Channels',
      '+100K Movies and TV Shows',
      'FHD & HD Channels',
      'Instant Activation!',
      'Free update (TVs and VODs)',
      'AntiFreeze Technology',
      'TV Guide (EPG)',
      'M3U & MAG Format',
      '99% Uptime Servers',
      'Worldwide Access',
    ],
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    title: 'Choose Your Premium Plan',
    subtitle: 'Every plan includes everything. The only question is how much you want to save.',
    channelsSummary: '+33K Worldwide Channels',
    vodSummary: '+120K Movies and TV Shows',
    qualitySummary: '4K, FHD & HD Channels',
    features: [
      '+33K Worldwide Channels',
      '+120K Movies and TV Shows',
      '4K, FHD & HD Channels',
      'Instant Activation!',
      'Free update (TVs and VODs)',
      'AntiFreeze Technology',
      'TV Guide (EPG)',
      'M3U & MAG Format',
      '99% Uptime Servers',
      'Worldwide Access',
    ],
  },
};

export const DEVICE_COUNTS = [1, 2, 3, 4, 5] as const;

export const STANDARD_PRICING_MATRIX: Record<number, Record<PlanDurationId, PlanPriceEntry>> = {
  1: {
    '1m': { price: 13.99, priceDisplay: '$13.99', perMonth: '1 month of everything' },
    '3m': { price: 28.99, priceDisplay: '$28.99', perMonth: '= $9.66 per month', saveBadge: 'SAVE 25%' },
    '6m': { price: 44.99, priceDisplay: '$44.99', perMonth: '= $7.50 per month', saveBadge: 'SAVE 45%' },
    '12m': { price: 64.99, priceDisplay: '$64.99', perMonth: '= $5.42 per month', saveBadge: 'SAVE 60%' },
  },
  2: {
    '1m': { price: 25, priceDisplay: '$25', perMonth: '= $25.00 per month' },
    '3m': { price: 50, priceDisplay: '$50', perMonth: '= $16.67 per month', saveBadge: 'SAVE 33%' },
    '6m': { price: 80, priceDisplay: '$80', perMonth: '= $13.33 per month', saveBadge: 'SAVE 47%' },
    '12m': { price: 95, priceDisplay: '$95', perMonth: '= $7.92 per month', saveBadge: 'SAVE 68%' },
  },
  3: {
    '1m': { price: 35, priceDisplay: '$35', perMonth: '= $35.00 per month' },
    '3m': { price: 70, priceDisplay: '$70', perMonth: '= $23.33 per month', saveBadge: 'SAVE 33%' },
    '6m': { price: 110, priceDisplay: '$110', perMonth: '= $18.33 per month', saveBadge: 'SAVE 48%' },
    '12m': { price: 130, priceDisplay: '$130', perMonth: '= $10.83 per month', saveBadge: 'SAVE 69%' },
  },
  4: {
    '1m': { price: 45, priceDisplay: '$45', perMonth: '= $45.00 per month' },
    '3m': { price: 90, priceDisplay: '$90', perMonth: '= $30.00 per month', saveBadge: 'SAVE 33%' },
    '6m': { price: 140, priceDisplay: '$140', perMonth: '= $23.33 per month', saveBadge: 'SAVE 48%' },
    '12m': { price: 165, priceDisplay: '$165', perMonth: '= $13.75 per month', saveBadge: 'SAVE 69%' },
  },
  5: {
    '1m': { price: 55, priceDisplay: '$55', perMonth: '= $55.00 per month' },
    '3m': { price: 110, priceDisplay: '$110', perMonth: '= $36.67 per month', saveBadge: 'SAVE 33%' },
    '6m': { price: 170, priceDisplay: '$170', perMonth: '= $28.33 per month', saveBadge: 'SAVE 48%' },
    '12m': { price: 200, priceDisplay: '$200', perMonth: '= $16.67 per month', saveBadge: 'SAVE 70%' },
  },
};

export const PREMIUM_PRICING_MATRIX: Record<number, Record<PlanDurationId, PlanPriceEntry>> = {
  1: {
    '1m': { price: 16.99, priceDisplay: '$16.99', perMonth: '1 month of everything' },
    '3m': { price: 34.99, priceDisplay: '$34.99', perMonth: '= $11.66 per month', saveBadge: 'SAVE 25%' },
    '6m': { price: 54.99, priceDisplay: '$54.99', perMonth: '= $9.17 per month', saveBadge: 'SAVE 45%' },
    '12m': { price: 79.99, priceDisplay: '$79.99', perMonth: '= $6.67 per month', saveBadge: 'SAVE 60%' },
  },
  2: {
    '1m': { price: 27.99, priceDisplay: '$27.99', perMonth: '= $27.99 per month' },
    '3m': { price: 54.99, priceDisplay: '$54.99', perMonth: '= $18.33 per month', saveBadge: 'SAVE 35%' },
    '6m': { price: 84.99, priceDisplay: '$84.99', perMonth: '= $14.17 per month', saveBadge: 'SAVE 49%' },
    '12m': { price: 129.99, priceDisplay: '$129.99', perMonth: '= $10.83 per month', saveBadge: 'SAVE 61%' },
  },
  3: {
    '1m': { price: 36.99, priceDisplay: '$36.99', perMonth: '= $36.99 per month' },
    '3m': { price: 69.99, priceDisplay: '$69.99', perMonth: '= $23.33 per month', saveBadge: 'SAVE 37%' },
    '6m': { price: 109.99, priceDisplay: '$109.99', perMonth: '= $18.33 per month', saveBadge: 'SAVE 50%' },
    '12m': { price: 159.99, priceDisplay: '$159.99', perMonth: '= $13.33 per month', saveBadge: 'SAVE 64%' },
  },
  4: {
    '1m': { price: 44.99, priceDisplay: '$44.99', perMonth: '= $44.99 per month' },
    '3m': { price: 84.99, priceDisplay: '$84.99', perMonth: '= $28.33 per month', saveBadge: 'SAVE 37%' },
    '6m': { price: 129.99, priceDisplay: '$129.99', perMonth: '= $21.67 per month', saveBadge: 'SAVE 52%' },
    '12m': { price: 189.99, priceDisplay: '$189.99', perMonth: '= $15.83 per month', saveBadge: 'SAVE 65%' },
  },
  5: {
    '1m': { price: 56.99, priceDisplay: '$56.99', perMonth: '= $56.99 per month' },
    '3m': { price: 102.99, priceDisplay: '$102.99', perMonth: '= $34.33 per month', saveBadge: 'SAVE 40%' },
    '6m': { price: 154.99, priceDisplay: '$154.99', perMonth: '= $25.83 per month', saveBadge: 'SAVE 55%' },
    '12m': { price: 224.99, priceDisplay: '$224.99', perMonth: '= $18.75 per month', saveBadge: 'SAVE 67%' },
  },
};

export const PRICING_BY_SERVICE: Record<ServiceTierId, Record<number, Record<PlanDurationId, PlanPriceEntry>>> = {
  standard: STANDARD_PRICING_MATRIX,
  premium: PREMIUM_PRICING_MATRIX,
};

// Backwards-compatible default reference (Premium 1-5 devices)
export const PRICING_MATRIX = PREMIUM_PRICING_MATRIX;

export function buildPlanWhatsAppMessage(
  service: ServiceTierId,
  durationId: PlanDurationId,
  devices: number
): string {
  const serviceName = service === 'premium' ? 'Premium' : 'Standard';
  const durationPhrase =
    durationId === '1m'
      ? service === 'standard'
        ? 'one month'
        : '1 month'
      : durationId === '3m'
        ? '3 months'
        : durationId === '6m'
          ? '6 months'
          : '12 months';
  const deviceLabel = devices === 1 ? '1 Device' : `${devices} Devices`;
  return `Hello My IPTV Sub👋\nI would like to subscribe to your ${durationPhrase} ${serviceName} plan (${deviceLabel})`;
}

export function buildPlanWhatsAppHref(
  service: ServiceTierId,
  durationId: PlanDurationId,
  devices: number
): string {
  return `https://wa.me/12097559199?text=${encodeURIComponent(
    buildPlanWhatsAppMessage(service, durationId, devices)
  )}`;
}

export const PLAN_FEATURES = SERVICE_TIERS.premium.features;

export const DEVICE_GUIDES = [
  {
    slug: 'iptv-firestick',
    name: 'Firestick & Fire TV',
    shortName: 'Firestick',
    time: '10 minutes',
    summary: 'Sideload TiviMate or IPTV Smarters Pro using the Amazon Downloader app.',
    href: '/setup-guide/iptv-firestick/',
  },
  {
    slug: 'iptv-smart-tv',
    name: 'Samsung & LG Smart TV',
    shortName: 'Smart TV',
    time: '10 minutes',
    summary: 'Activate IBO Player or SmartOne on Tizen and webOS TVs with MAC pairing.',
    href: '/setup-guide/iptv-smart-tv/',
  },
  {
    slug: 'iptv-apple-tv',
    name: 'Apple TV',
    shortName: 'Apple TV',
    time: '8 minutes',
    summary: 'Sign in with Xtream Codes using UHF, Chillio, or IPTVX from the App Store.',
    href: '/setup-guide/iptv-apple-tv/',
  },
  {
    slug: 'iptv-android',
    name: 'Android TV & Phones',
    shortName: 'Android',
    time: '8 minutes',
    summary: 'Install TiviMate or Sparkle TV directly from Google Play on Shield, Onn, or phones.',
    href: '/setup-guide/iptv-android/',
  },
  {
    slug: 'iptv-iphone-ipad',
    name: 'iPhone & iPad',
    shortName: 'iPhone & iPad',
    time: '6 minutes',
    summary: 'Stream on iOS with Smarters Player Lite, UHF, or GSE and cast via AirPlay.',
    href: '/setup-guide/iptv-iphone-ipad/',
  },
  {
    slug: 'iptv-windows-mac',
    name: 'Windows & Mac',
    shortName: 'Windows & Mac',
    time: '6 minutes',
    summary: 'Watch on desktop using VLC Media Player, M3U playlists, or native desktop apps.',
    href: '/setup-guide/iptv-windows-mac/',
  },
  {
    slug: 'iptv-mag-box',
    name: 'MAG Box',
    shortName: 'MAG Box',
    time: '5 minutes',
    summary: 'Pair your Infomir MAG portal using your 00:1A:79 hardware MAC address.',
    href: '/setup-guide/iptv-mag-box/',
  },
];

export interface BlogCategoryInfo {
  slug: string;
  name: string;
  seoTitle: string;
  description: string;
}

export const BLOG_CATEGORIES: BlogCategoryInfo[] = [
  {
    slug: 'buying',
    name: 'Buying',
    seoTitle: 'US IPTV Buying Guides, Trials & Advice | My IPTV Sub',
    description: 'Practical US buyer advice on evaluating IPTV services, testing 24-hour trials, avoiding inflated channel claims, and picking reliable support.',
  },
  {
    slug: 'basics',
    name: 'Basics',
    seoTitle: 'IPTV Basics, Speeds & Streaming Guides | My IPTV Sub',
    description: 'Clear technical explainers on how IPTV works, OTT vs IPTV differences, video on demand, closed captions, 4K vs 8K claims, and bandwidth speed planning.',
  },
  {
    slug: 'setup',
    name: 'Setup',
    seoTitle: 'IPTV Device Setup Guides & Walkthroughs | My IPTV Sub',
    description: 'Step-by-step IPTV installation guides for Firestick, Samsung and LG Smart TVs, Roku workarounds, Android TV boxes, Sony Bravia, HDHomeRun, and MAG.',
  },
  {
    slug: 'apps',
    name: 'Apps',
    seoTitle: 'Best IPTV Player Apps, EPG & M3U Guides | My IPTV Sub',
    description: 'In-depth guides for TiviMate, IPTV Smarters Pro, Plex, Chillio, GSE, IBO Player, XMLTV EPG guide mapping, M3U playlist editing, DVR, and catch-up TV.',
  },
  {
    slug: 'fixes',
    name: 'Fixes',
    seoTitle: 'IPTV Buffering Fixes & ISP Troubleshoot | My IPTV Sub',
    description: 'Troubleshooting guides for stopping buffering, diagnosing ISP throttling and data caps, VPN conflicts, mobile carrier blocks, and source bitrates.',
  },
  {
    slug: 'costs',
    name: 'Costs',
    seoTitle: 'IPTV Cost Comparisons, Pricing & Billing | My IPTV Sub',
    description: 'Transparent US cost comparisons covering cable TV fees, vMVPD pricing, annual vs monthly IPTV plans, payment methods, and cancellation steps.',
  },
  {
    slug: 'channels-and-sports',
    name: 'Channels & Sports',
    seoTitle: 'Channels & Sports IPTV Guides & Articles | My IPTV Sub',
    description: 'US channel coverage guides covering local broadcast stations, NFL Sunday Ticket alternatives, NBA, PPV live events, ION Plus, and South Asian channels.',
  },
  {
    slug: 'legal-and-infrastructure',
    name: 'Legal & Infrastructure',
    seoTitle: 'Legal & Infrastructure IPTV Guides & Articles | My IPTV Sub',
    description: 'Guides on US copyright law, APK safety, spotting IPTV scams, reseller panels, enterprise and government IPTV architecture, hardware encoders, and hosting.',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Pricing', href: '/pricing/' },
  { label: '4K IPTV', href: '/4k-iptv/' },
  { label: 'Setup Guides', href: '/setup-guide/', hasDropdown: true },
  { label: 'Channels', href: '/channels/' },
  { label: 'FAQ', href: '/faq/' },
  { label: 'Contact', href: '/contact/' },
];
