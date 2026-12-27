/** What Cloudflare gives the Worker: only the parts of it that we use. */
declare module 'cloudflare:workers' {
  export const env: import('./bindings').Bindings;
}

declare module '*?raw' {
  const text: string;
  export default text;
}
