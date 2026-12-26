import { HttpInterceptorFn } from '@angular/common/http';
import { REQUEST, REQUEST_CONTEXT, inject } from '@angular/core';

/** What the server says about itself with every page it wants. */
export interface PageContext {
  /** Without one, the address the visitor used has to do. */
  readonly ownAddress: string | undefined;
}

/**
 * While it draws a page, the server asks its own API directly, not through the
 * address the visitor used: that one may not lead anywhere from inside a
 * container or behind a proxy. `server.ts` says where it listens.
 */
export const askOwnServer: HttpInterceptorFn = (request, next) => {
  const context: Partial<PageContext> | null = inject(REQUEST_CONTEXT);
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
