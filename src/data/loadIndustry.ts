import { IndustryConfig } from '../demo/demoTypes';

const cache = new Map<string, IndustryConfig>();

const LOADERS: Record<string, () => Promise<{ default: IndustryConfig }>> = {
  'real-estate': () => import('./industries/real-estate'),
  cafes: () => import('./industries/cafes'),
  clinics: () => import('./industries/clinics'),
  salons: () => import('./industries/salons'),
  restaurants: () => import('./industries/restaurants'),
  schools: () => import('./industries/schools'),
  hotels: () => import('./industries/hotels'),
  'facility-management': () => import('./industries/facility-management'),
  'insurance-banking': () => import('./industries/insurance-banking'),
};

export function getCachedIndustryBySlug(slug: string): IndustryConfig | undefined {
  return cache.get(slug);
}

export async function loadIndustryBySlug(slug: string): Promise<IndustryConfig | undefined> {
  const cached = cache.get(slug);
  if (cached) return cached;
  const loader = LOADERS[slug];
  if (!loader) return undefined;
  const mod = await loader();
  cache.set(slug, mod.default);
  return mod.default;
}
