import { HttpErrorResponse } from '@angular/common/http';
import { ApiError } from '@marketplace/core/api/util';

/** The backend explains a refusal as `{ "message": "…" }`. */
export function toApiError(error: unknown): ApiError {
  if (!(error instanceof HttpErrorResponse)) {
    return new ApiError(0, 'The request failed');
  }
  const explanation: unknown = error.error?.message;
  // Without an answer there is no body, but an error from the browser.
  const hasExplanation = error.status > 0 && typeof explanation === 'string';
  return new ApiError(
    error.status,
    hasExplanation ? explanation : `The request failed (${error.status})`,
  );
}
