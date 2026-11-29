import { Language } from '../i18n/translations';

export interface RouteSeoPayload {
  title: string;
  description: string;
  path: string;
  ogImage: string;
  lang: Language;
  industryName?: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  if (typeof document === 'undefined') return;
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(payload: RouteSeoPayload, fullUrl: string, fullImageUrl: string) {
  if (typeof document === 'undefined') return;
  let script = document.getElementById('viaara-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'viaara-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: payload.industryName ? `Viaara Tech — ${payload.industryName}` : 'Viaara Tech Workspace',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'iOS, Android, Web',
    inLanguage: payload.lang === 'ar' ? 'ar-EG' : 'en-US',
    url: fullUrl,
    image: fullImageUrl,
    description: payload.description,
    publisher: {
      '@type': 'Organization',
      name: 'Viaara Tech',
      url: typeof window !== 'undefined' ? window.location.origin : '',
    },
  };

  script.textContent = JSON.stringify(schema);
}

function upsertZekyJsonLd(lang: Language) {
  if (typeof document === 'undefined') return;
  let script = document.getElementById('zeky-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'zeky-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const zekySchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Zeky',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Android, iOS, Web',
    inLanguage: lang === 'ar' ? 'ar-EG' : 'en-US',
    url: 'https://zeky.viaara-tech.com/',
    downloadUrl: [
      'https://play.google.com/store/apps/details?id=com.abdalluh.zeky',
      'https://apps.apple.com/app/id6759226041',
    ],
    installUrl: [
      'https://play.google.com/store/apps/details?id=com.abdalluh.zeky',
      'https://apps.apple.com/app/id6759226041',
      'https://zeky.viaara-tech.com/',
    ],
    sameAs: [
      'https://play.google.com/store/apps/details?id=com.abdalluh.zeky',
      'https://apps.apple.com/app/id6759226041',
      'https://zeky.viaara-tech.com/',
    ],
    publisher: {
      '@type': 'Organization',
      name: 'Viaara Tech',
    },
  };

  script.textContent = JSON.stringify(zekySchema);
}

export function applyRouteSeo(payload: RouteSeoPayload) {
  if (typeof document === 'undefined') return;

  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const normalizedPath = payload.path.startsWith('/') ? payload.path : `/${payload.path}`;
  const fullUrl = `${origin}${normalizedPath}`;
  const fullImageUrl = payload.ogImage.startsWith('http')
    ? payload.ogImage
    : `${origin}${payload.ogImage.startsWith('/') ? payload.ogImage : `/${payload.ogImage}`}`;

  document.title = payload.title;
  upsertMeta('name', 'description', payload.description);
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:title', payload.title);
  upsertMeta('property', 'og:description', payload.description);
  upsertMeta('property', 'og:url', fullUrl);
  upsertMeta('property', 'og:image', fullImageUrl);
  upsertMeta('property', 'og:locale', payload.lang === 'ar' ? 'ar_EG' : 'en_US');
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', payload.title);
  upsertMeta('name', 'twitter:description', payload.description);
  upsertMeta('name', 'twitter:image', fullImageUrl);
  upsertCanonical(fullUrl);
  upsertJsonLd(payload, fullUrl, fullImageUrl);
  upsertZekyJsonLd(payload.lang);
}
