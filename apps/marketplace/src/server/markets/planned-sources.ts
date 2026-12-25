import {
  DemoConnection,
  DemoOptions,
  createDemoConnection,
} from '@marketplace/sources/demo/connection';
import { connections, sources } from '../registry/sources';
import { SourcesFor } from '@marketplace/server/open-market';

/**
 * Every adapter we have, with one connection per system for all markets.
 * @param demo where the demo keeps what people change, and who may try it
 */
export function plannedSources(
  demo: DemoOptions = {},
  connection: DemoConnection = createDemoConnection(demo),
): SourcesFor {
  const open = new Map<string, unknown>([['demo', connection]]);
  const connectionTo = (source: string): never => {
    if (!open.has(source)) open.set(source, connections[source]?.());
    // The registry pairs every adapter with the connection it takes.
    return open.get(source) as never;
  };
  return (market) =>
    sources.map(({ source, kind, create }) => ({
      source,
      kind,
      create: () => create(market, connectionTo(source)),
    }));
}
