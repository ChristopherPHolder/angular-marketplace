import {
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
  HttpXsrfTokenExtractor,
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
 * the first write of a visit fetches one. Angular has looked for a token by then
 * and found none, so this one is added here.
 */
export const fetchTokenBeforeWriting: HttpInterceptorFn = (request, next) => {
  const tokens = inject(ForgeryTokens);
  const needsToken =
    !['GET', 'HEAD'].includes(request.method) &&
    request.url.startsWith('/api/') &&
    !tokens.hasOne();
  return needsToken
    ? tokens.fetch(next).pipe(switchMap(() => next(tokens.addTo(request))))
    : next(request);
};

@Service()
class ForgeryTokens {
  private readonly document = inject(DOCUMENT);
  private readonly extractor = inject(HttpXsrfTokenExtractor);
  private fetching: Observable<unknown> | undefined;

  hasOne(): boolean {
    return /(^|; )XSRF-TOKEN=/.test(this.document.cookie);
  }

  addTo<T>(request: HttpRequest<T>): HttpRequest<T> {
    const token = this.extractor.getToken();
    return token
      ? request.clone({ setHeaders: { 'X-XSRF-TOKEN': token } })
      : request;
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
