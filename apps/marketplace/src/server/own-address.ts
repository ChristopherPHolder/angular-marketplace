import { HttpInterceptorFn } from '@angular/common/http';
import { REQUEST, REQUEST_CONTEXT, inject } from '@angular/core';
import type { Rendering } from '@marketplace/core/configuration/util';
import type { ChosenMarketContext } from '@marketplace/core/navigation/data-access';

/** What the server says about itself with every page it wants. */
export interface PageContext extends ChosenMarketContext {
  /** Without one, the address the visitor used has to do. */
  readonly ownAddress: string | undefined;
  /** How this page gets to the browser. `rendering.ts` sees to it. */
  readonly rendering: Rendering;
}

/**
 * While it draws a page, the server asks its own API directly, not through the
 * address the visitor used: that one may not lead anywhere from inside a
 * container or behind a proxy. `server.ts` says where it listens.
 */
export const askOwnServer: HttpInterceptorFn = (request, next) => {
  const context = inject(REQUEST_CONTEXT) as PageContext | null;
  const origin = context?.ownAddress;
  const visited = inject(REQUEST, { optional: true })?.url;
  if (!origin || !visited) return next(request);
  const wanted = new URL(request.url, visited);
  if (wanted.origin !== new URL(visited).origin) return next(request);
  return next(
    request.clone({
      url: `${origin}${wanted.pathname}${wanted.search}`,
      // Packing it only to unpack it here again would take longer.
      setHeaders: { 'Accept-Encoding': 'identity' },
    }),
  );
};
