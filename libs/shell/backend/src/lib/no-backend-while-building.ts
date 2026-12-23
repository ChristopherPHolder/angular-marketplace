import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { REQUEST, inject } from '@angular/core';
import { throwError } from 'rxjs';

/**
 * The build starts the app once to read its routes, without a visitor and
 * without a backend. Answering at once keeps it from waiting for one.
 */
export const noBackendWhileBuilding: HttpInterceptorFn = (request, next) =>
  inject(REQUEST, { optional: true })
    ? next(request)
    : throwError(
        () => new HttpErrorResponse({ status: 401, url: request.url }),
      );
