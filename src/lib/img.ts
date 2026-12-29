declare global {
  interface Window { __IMG__?: Record<string, string> }
}

export function img(key: string): string {
  if (typeof window !== "undefined" && window.__IMG__?.[key]) return window.__IMG__[key];
  return `/img/${key}.webp`;
}
