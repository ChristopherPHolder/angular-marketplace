import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { Process, ProcessBackend } from '@marketplace/core/processes/util';
import { PROCESSES, PROCESS_BACKEND, Processes } from './processes';

/**
 * @param processes every process the app knows
 * @param backend where they happen; may call `inject()`
 */
export function provideProcesses(
  processes: readonly Process[],
  backend: () => ProcessBackend,
): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: PROCESSES, useValue: processes, multi: true },
    { provide: PROCESS_BACKEND, useFactory: backend },
    Processes,
  ]);
}
