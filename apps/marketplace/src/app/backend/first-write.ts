import {
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { DOCUMENT, Service, inject } from '@angular/core';
import {
  Observable,
  catchError,
  finalize,
  last,
  of,
  share,
  switchMap,
} from 'rxjs';

/**
 * The backend refuses writes without a token, and gives one to whoever asks who
 * is signed in. Pages come without it, because everybody gets the same page. So
 * the first write of a visit fetches one. It has to run before the interceptor
 * that copies the token into the request, which is `provideApi()`'s.
 */
export const fetchTokenBeforeWriting: HttpInterceptorFn = (request, next) => {
  const tokens = inject(ForgeryTokens);
  const needsToken =
    !['GET', 'HEAD'].includes(request.method) &&
    request.url.startsWith('/api/') &&
    !tokens.hasOne();
  return needsToken
    ? tokens.fetch(next).pipe(switchMap(() => next(request)))
    : next(request);
};

@Service()
class ForgeryTokens {
  private readonly document = inject(DOCUMENT);
  private fetching: Observable<unknown> | undefined;

  hasOne(): boolean {
    return /(^|; )XSRF-TOKEN=/.test(this.document.cookie);
  }

  /** One for all writes that start together: a second would replace the first. */
  fetch(next: HttpHandlerFn): Observable<unknown> {
    // Without `transferCache`, the answer could come from the page, without a cookie.
    const whoAmI = new HttpRequest('GET', '/api/session', {
      transferCache: false,
    });
    this.fetching ??= next(whoAmI).pipe(
      last(),
      // The write itself will tell what is wrong.
      catchError(() => of(undefined)),
      finalize(() => (this.fetching = undefined)),
      share(),
    );
    return this.fetching;
  }
}
