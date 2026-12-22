import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { ConsoleErrorReporter } from './console-error-reporter';

export function provideErrorReporting(): EnvironmentProviders {
  return makeEnvironmentProviders([
    ConsoleErrorReporter,
    { provide: ErrorReporter, useExisting: ConsoleErrorReporter },
  ]);
}
