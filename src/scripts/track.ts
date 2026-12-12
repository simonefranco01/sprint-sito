// Misurazione degli eventi, indipendente dallo strumento.
// Lo strumento di statistica non è ancora scelto: per ora gli eventi sono solo emessi
// come CustomEvent 'sprint:track' e, se esiste, inviati a window.dataLayer.
// Nessuno script di terze parti viene caricato qui.

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function track(name: string, data: Record<string, unknown> = {}) {
  const detail = { event: name, ...data };
  window.dispatchEvent(new CustomEvent('sprint:track', { detail }));
  window.dataLayer?.push(detail);
  if (import.meta.env.DEV) console.debug('[track]', detail);
}
