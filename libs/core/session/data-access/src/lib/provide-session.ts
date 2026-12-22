import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideAppInitializer,
} from '@angular/core';
import { SessionLoader } from './session-loader';

/**
 * Finds out who is here before the first page opens. The server sends the answer
 * along, so the browser starts with it and never shows a visitor's page first.
 *
 * `GET /api/session` answers a `SessionUser`, or `null` for a visitor.
 */
export function provideSession(): EnvironmentProviders {
  return makeEnvironmentProviders([
    SessionLoader,
    provideAppInitializer(() => inject(SessionLoader).start()),
  ]);
}
