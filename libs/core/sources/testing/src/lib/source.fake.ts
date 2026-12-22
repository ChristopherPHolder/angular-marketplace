import { formatSourceId } from '@marketplace/core/sources/util';

export interface Thing {
  readonly id: string;
  readonly name: string;
}

/** An outside system in memory. It can be told to break down. */
export class SourceFake {
  private state: 'working' | 'broken' | 'silent' = 'working';

  /** @param names by the source's own id */
  constructor(
    readonly source: string,
    private readonly names: Readonly<Record<string, string>>,
  ) {}

  /** From now on it fails at once. */
  break(): void {
    this.state = 'broken';
  }

  /** From now on it never answers. */
  goSilent(): void {
    this.state = 'silent';
  }

  async load(ids: readonly string[]): Promise<readonly Thing[]> {
    if (this.state === 'broken') throw new Error(`${this.source} is down`);
    if (this.state === 'silent') return new Promise(() => undefined);
    return ids.flatMap((id) => {
      const name = this.names[id];
      const { source } = this;
      return name ? [{ id: formatSourceId({ source, id }), name }] : [];
    });
  }

  /** To give to a `SourceRegistry`. */
  as(kind: string): {
    readonly source: string;
    readonly kind: string;
    readonly create: () => SourceFake;
  } {
    return { source: this.source, kind, create: () => this };
  }
}
