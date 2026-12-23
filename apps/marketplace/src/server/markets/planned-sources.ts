import { connections, sources } from '../registry/sources';
import { SourcesFor } from '@marketplace/server/open-market';

/** Every adapter we have, with one connection per system for all markets. */
export function plannedSources(): SourcesFor {
  const open = new Map<string, unknown>();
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
