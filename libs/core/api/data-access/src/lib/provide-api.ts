import { provideHttpClient, withXsrfConfiguration } from '@angular/common/http';
import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { ApiClient } from '@marketplace/core/api/util';
import { HttpApiClient } from './http-api-client';

/**
 * Connects the app to our own backend under `/api`.
 *
 * The backend puts a random value in the `XSRF-TOKEN` cookie and refuses writes
 * that don't repeat it in the `X-XSRF-TOKEN` header, which other sites can't do.
 */
export function provideApi(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideHttpClient(
      withXsrfConfiguration({
        cookieName: 'XSRF-TOKEN',
        headerName: 'X-XSRF-TOKEN',
      }),
    ),
    HttpApiClient,
    { provide: ApiClient, useExisting: HttpApiClient },
  ]);
}
