/** What Cloudflare gives the Worker: only the parts of it that we use. */
declare module 'cloudflare:workers' {
  export const env: import('./bindings').Bindings;
}

/** Vite puts the files there while it builds. */
interface ImportMeta {
  glob<T>(
    files: string,
    how: { query: string; import: string; eager: true },
  ): Record<string, T>;
}

declare module '*?raw' {
  const text: string;
  export default text;
}
