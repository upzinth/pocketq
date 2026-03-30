import seoDefaultsJson from '../../data/json/site/seo-defaults.json';
import siteSettingsJson from '../../data/json/site/site-settings.json';
import queueTypesJson from '../../data/json/config/queue-types.json';
import countersJson from '../../data/json/config/counters.json';
import workflowDefinitionsJson from '../../data/json/workflows/workflow-definitions.json';
import queueStateJson from '../../data/json/queues/queue-state.json';
import reportsDailyJson from '../../data/json/analytics/reports-daily.json';
import predictionsJson from '../../data/json/analytics/predictions.json';
import type {
  Counter,
  DailyReport,
  Prediction,
  QueueSnapshot,
  QueueType,
  SeoDefaults,
  SiteSettings,
  WorkflowDefinition
} from '@/lib/types';

export const seoDefaults = seoDefaultsJson as SeoDefaults;
export const siteSettings = siteSettingsJson as SiteSettings;
export const queueTypes = queueTypesJson as QueueType[];
export const counters = countersJson as Counter[];
export const workflows = workflowDefinitionsJson as WorkflowDefinition[];
export const queueSnapshot = queueStateJson as QueueSnapshot;
export const dailyReports = reportsDailyJson as DailyReport[];
export const predictions = predictionsJson as Prediction[];

export function getWorkflowByService(serviceType: string) {
  return workflows.find((workflow) => workflow.serviceType === serviceType);
}

export function getIndustryBySlug(slug: string) {
  return siteSettings.industries.find((industry) => industry.slug === slug);
}
