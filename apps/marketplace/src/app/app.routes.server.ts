import { RenderMode, ServerRoute } from '@angular/ssr';

/** Every page depends on the market, the person and their screen. */
export const serverRoutes: ServerRoute[] = [
  { path: '**', renderMode: RenderMode.Server },
];
