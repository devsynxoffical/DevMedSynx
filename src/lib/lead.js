// Sends a lead to /api/lead.php (emailed to the team, CSV copy kept on the server).
const loadedAt = typeof performance !== 'undefined' ? performance.now() : 0;

export function rememberAttribution() {
  if (typeof window === 'undefined') return;
  try {
    const params = new URLSearchParams(window.location.search);
    const utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'gclid']
      .filter((k) => params.get(k))
      .map((k) => `${k}=${params.get(k)}`)
      .join('&');
    if (utm && !sessionStorage.getItem('dms_utm')) sessionStorage.setItem('dms_utm', utm);
    if (!sessionStorage.getItem('dms_ref')) sessionStorage.setItem('dms_ref', document.referrer || 'direct');
  } catch { /* storage blocked */ }
}

export async function submitLead(fields) {
  let utm = '';
  let referrer = '';
  try {
    utm = sessionStorage.getItem('dms_utm') || '';
    referrer = sessionStorage.getItem('dms_ref') || '';
  } catch { /* storage blocked */ }

  const res = await fetch('/api/lead.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...fields,
      page: window.location.pathname,
      referrer,
      utm,
      elapsed: Math.round(performance.now() - loadedAt),
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || !body.ok) throw new Error(body.error || 'Something went wrong. Please call +1 (386) 456-4019.');

  // Conversion event for Google Analytics / Ads, if a tag is installed.
  if (typeof window.gtag === 'function') {
    window.gtag('event', fields.type === 'newsletter' ? 'sign_up' : 'generate_lead', { form_type: fields.type });
  }
  if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: 'lead_submitted', form_type: fields.type });
  return body;
}
