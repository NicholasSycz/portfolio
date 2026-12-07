export type AnalyticsChoice = 'allowed' | 'declined';
export const analyticsChoiceKey = 'portfolio.analytics';

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function readAnalyticsChoice(): AnalyticsChoice | null {
  try {
    const saved = window.localStorage.getItem(analyticsChoiceKey);
    return saved === 'allowed' || saved === 'declined' ? saved : null;
  } catch {
    return null;
  }
}

export function saveAnalyticsChoice(choice: AnalyticsChoice) {
  try {
    window.localStorage.setItem(analyticsChoiceKey, choice);
  } catch {
    // Browsers with storage disabled can still apply the choice to this visit.
  }
}

function gtag(command: 'consent', action: 'default' | 'update', settings: Record<string, string>) {
  // Google's command queue expects an arguments object.
  window.dataLayer!.push(arguments);
}

function clearAnalyticsCookies() {
  const domains = window.location.hostname.split('.');
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0];
    if (name !== '_ga' && !name.startsWith('_ga_')) continue;
    const expired = name + '=; Max-Age=0; Path=/';
    document.cookie = expired;
    // Analytics may set its cookies on a parent domain as well as the current host.
    for (let i = 0; i < domains.length - 1; i++) {
      document.cookie = expired + '; Domain=' + domains.slice(i).join('.');
    }
  }
}

export function applyAnalyticsChoice(choice: AnalyticsChoice | null) {
  const tag = document.getElementById('google-tag-manager');
  if (choice === 'allowed') {
    if (tag) return;
    window.dataLayer ??= [];
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.id = 'google-tag-manager';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-P5PGJXLX';
    document.head.appendChild(script);
    return;
  }

  if (tag) gtag('consent', 'update', { analytics_storage: 'denied' });
  if (tag || choice === 'declined') clearAnalyticsCookies();
  // A loaded tag can keep measuring until the current document is unloaded.
  if (tag) window.location.reload();
}
