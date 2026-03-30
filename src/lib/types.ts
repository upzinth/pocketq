export type NavItem = {
  label: string;
  href: string;
};

export type SeoDefaults = {
  siteName: string;
  siteUrl: string;
  defaultTitle: string;
  titleTemplate: string;
  defaultDescription: string;
  defaultOgImage: string;
  keywords: string[];
};

export type HeroStat = {
  label: string;
  value: string;
};

export type FeatureItem = {
  title: string;
  description: string;
  href: string;
};

export type IndustryItem = {
  slug: string;
  title: string;
  description: string;
  highlights: string[];
};

export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  ctaLabel: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type SiteSettings = {
  companyName: string;
  logoText: string;
  navigation: NavItem[];
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    ctaPrimary: NavItem;
    ctaSecondary: NavItem;
    image: {
      src: string;
      alt: string;
    };
    stats: HeroStat[];
  };
  features: FeatureItem[];
  industries: IndustryItem[];
  pricing: PricingPlan[];
  faqs: FaqItem[];
};

export type QueueType = {
  id: string;
  label: string;
  priority: 'normal' | 'urgent' | 'vip';
  averageServiceMinutes: number;
  supportedCounters: string[];
};

export type Counter = {
  id: string;
  name: string;
  services: string[];
  status: 'open' | 'busy' | 'offline';
  staffName: string;
  queueLength: number;
};

export type Ticket = {
  ticketNumber: string;
  customerName: string;
  serviceType: string;
  priority: 'normal' | 'urgent' | 'vip';
  status: 'waiting' | 'called' | 'serving' | 'completed';
  counterId?: string;
  estimatedWaitMinutes: number;
  createdAt: string;
};

export type QueueSnapshot = {
  generatedAt: string;
  currentServing: Ticket[];
  waitingTickets: Ticket[];
  counters: Counter[];
};

export type WorkflowStep = {
  id: string;
  name: string;
  estimatedMinutes: number;
  counters: string[];
};

export type WorkflowDefinition = {
  id: string;
  serviceType: string;
  steps: WorkflowStep[];
};

export type DailyReport = {
  date: string;
  totalCustomers: number;
  averageWaitMinutes: number;
  peakWindow: string;
  bottleneck: string;
  recommendation: string;
};

export type Prediction = {
  date: string;
  expectedCustomers: number;
  peakWindow: string;
  recommendedCounters: number;
  confidence: number;
};
