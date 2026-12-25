import { HttpInterceptorFn } from '@angular/common/http';
import { REQUEST, inject } from '@angular/core';

/**
 * While it draws a page, the server asks its own API directly, not through the
 * address the visitor used: that one may not lead anywhere from inside a
 * container or behind a proxy. `server.ts` says where it listens.
 */
export const askOwnServer: HttpInterceptorFn = (request, next) => {
  const origin = process.env['INTERNAL_ORIGIN'];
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
