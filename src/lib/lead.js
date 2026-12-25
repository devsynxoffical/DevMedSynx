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

  const payload = JSON.stringify({
    ...fields,
    page: window.location.pathname,
    referrer,
    utm,
    elapsed: Math.round(performance.now() - loadedAt),
  });
  const fallback = 'We could not send your request. Please call +1 (386) 456-4019 or email info@devmedsynx.com.';

  // The host's bot protection sometimes answers with a challenge page instead of
  // the script's JSON. Retry a few times before giving up, so no lead is lost.
  let body = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    if (attempt) await new Promise((r) => setTimeout(r, 1200 * attempt));
    try {
      const res = await fetch('/api/lead.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        credentials: 'same-origin',
        body: payload,
      });
      const json = await res.json().catch(() => null);
      if (json && json.ok) { body = json; break; }
      if (json && json.error && res.status >= 400 && res.status < 500 && res.status !== 403 && res.status !== 415) {
        throw new Error(json.error); // real validation message from the server: show it
      }
    } catch (err) {
      if (err instanceof Error && !(err instanceof TypeError) && err.message) throw err;
    }
  }
  if (!body) throw new Error(fallback);

  // Conversion event for Google Analytics / Ads, if a tag is installed.
  if (typeof window.gtag === 'function') {
    window.gtag('event', fields.type === 'newsletter' ? 'sign_up' : 'generate_lead', { form_type: fields.type });
  }
  if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: 'lead_submitted', form_type: fields.type });
  return body;
}
