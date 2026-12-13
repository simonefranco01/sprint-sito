// Prefissa i percorsi interni con la base del sito.
// Su GitHub Pages il sito vive in /sprint-sito/; con un dominio proprio la base torna "/".
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function u(path: string): string {
  if (!path.startsWith('/')) return path;
  return base + path;
}
