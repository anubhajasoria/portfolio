// Local queue for a consent-managed tag manager. Never add form values, URLs or query strings.
export function track(event: string, fields: Record<string, string | number> = {}) {
  const browser = window as Window & { dataLayer?: object[] };
  (browser.dataLayer ??= []).push({ event, ...fields });
}
