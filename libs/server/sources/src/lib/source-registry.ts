import { ErrorReporter } from '@marketplace/core/errors/util';
import {
  SourceFacts,
  SourceRoutes,
  chooseSource,
  groupBySource,
  parseSourceId,
} from '@marketplace/core/sources/util';
import { Combined, combine } from './combine';

/** One source's answer to one kind of data. */
export interface SourceDefinition {
  /** The source's folder, such as `dealer-feed`. */
  readonly source: string;
  /** Such as `listing`. */
  readonly kind: string;
  /** Called once, when it is first needed. */
  readonly create: () => unknown;
}

export interface SourceRegistryOptions {
  /** In milliseconds, for each source. */
  readonly timeout?: number;
  readonly report?: ErrorReporter['report'];
}

export interface FoundSource<Contract> {
  readonly source: string;
  readonly implementation: Contract;
}

/**
 * Knows every source on our server. A plain class without Angular, made once
 * when the server starts. Each request brings its own market's routes.
 */
export class SourceRegistry {
  private readonly definitions: ReadonlyMap<string, SourceDefinition>;
  private readonly created = new Map<string, unknown>();

  constructor(
    definitions: readonly SourceDefinition[],
    private readonly options: SourceRegistryOptions = {},
  ) {
    this.definitions = new Map(
      definitions.map((one) => [`${one.kind} from ${one.source}`, one]),
    );
  }

  /** Who answers a new question, such as a search or a payment, in this market. */
  choose<Contract>(
    kind: string,
    routes: SourceRoutes,
    facts?: SourceFacts,
  ): FoundSource<Contract> {
    const source = chooseSource(routes[kind] ?? [], facts);
    if (!source) throw new Error(`This market has no source for ${kind}`);
    return { source, implementation: this.get(kind, source) };
  }

  /** Who answers for something that exists. Always the source it came from. */
  owner<Contract>(
    kind: string,
    sourceId: string,
  ): FoundSource<Contract> & { readonly id: string } {
    const { source, id } = parseSourceId(sourceId);
    return { source, id, implementation: this.get(kind, source) };
  }

  /**
   * Loads things that can come from several sources, in the order asked for.
   * What a source didn't find is left out.
   */
  async loadMany<Contract, T extends { readonly id: string }>(
    kind: string,
    sourceIds: readonly string[],
    load: (
      implementation: Contract,
      ids: readonly string[],
      signal: AbortSignal,
    ) => Promise<readonly T[]>,
    lastKnown?: (sourceId: string) => T | undefined,
  ): Promise<Combined<T>> {
    const parts = [...groupBySource(sourceIds)].map(([source, ids]) => ({
      source,
      load: async (signal: AbortSignal) =>
        load(this.get<Contract>(kind, source), ids, signal),
      lastKnown: () => {
        const known = ids
          .map((id) => lastKnown?.(`${source}:${id}`))
          .filter((one) => one !== undefined);
        return known.length ? known : undefined;
      },
    }));
    const combined = await combine(parts, { kind, ...this.options });
    const byId = new Map(combined.items.map((item) => [item.id, item]));
    return {
      ...combined,
      items: sourceIds
        .map((id) => byId.get(id))
        .filter((item) => item !== undefined),
    };
  }

  private get<Contract>(kind: string, source: string): Contract {
    const key = `${kind} from ${source}`;
    const definition = this.definitions.get(key);
    if (!definition) throw new Error(`There is no ${key}`);
    if (!this.created.has(key)) this.created.set(key, definition.create());
    return this.created.get(key) as Contract;
  }
}
