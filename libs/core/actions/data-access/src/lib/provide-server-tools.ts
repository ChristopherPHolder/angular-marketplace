import {
  EnvironmentProviders,
  Injector,
  inject,
  provideEnvironmentInitializer,
} from '@angular/core';
import { AgentTools } from './agent-tools';

/**
 * Lets an agent in the browser use every tool that programs get from
 * `/api/mcp`, as whoever is signed in. Most browsers have no use for it, and
 * load none of it.
 */
export function provideServerTools(): EnvironmentProviders {
  return provideEnvironmentInitializer(() => {
    if (!inject(AgentTools).canOffer) return;
    const injector = inject(Injector);
    import('./server-tools').then(
      ({ ServerTools }) => injector.get(ServerTools),
      // A page without tools for agents still works.
      () => undefined,
    );
  });
}
