import { isPlatformServer } from '@angular/common';
import {
  ErrorHandler,
  InjectionToken,
  PLATFORM_ID,
  Service,
  TransferState,
  Type,
  inject,
  makeStateKey,
  signal,
} from '@angular/core';
import {
  FieldDefinition,
  FieldRegistry,
  FieldSurface,
} from '@marketplace/core/catalog/util';

export const FIELD_DEFINITIONS = new InjectionToken<
  readonly (readonly FieldDefinition[])[]
>('FieldDefinitions');

type Key = `${string}/${FieldSurface}`;

const DRAWN = makeStateKey<readonly Key[]>('core-fields');

@Service({ autoProvided: false })
export class LazyFieldRegistry extends FieldRegistry {
  private readonly errors = inject(ErrorHandler);
  private readonly definitions = new Map(
    inject(FIELD_DEFINITIONS)
      .flat()
      .map((definition) => [definition.type, definition]),
  );
  private readonly loading = new Map<Key, Promise<void>>();
  private readonly loaded = signal<ReadonlyMap<Key, Type<unknown>>>(new Map());

  private readonly transfer = inject(TransferState);
  private readonly isServer = isPlatformServer(inject(PLATFORM_ID));

  /** What the server drew, so the browser can take over the same page. */
  async loadDrawn(): Promise<void> {
    await Promise.all(
      this.transfer.get(DRAWN, []).map((key) => {
        const [type, surface] = key.split('/') as [string, FieldSurface];
        return this.preload([type], [surface]);
      }),
    );
  }

  async preload(
    types: readonly string[],
    surfaces?: readonly FieldSurface[],
  ): Promise<void> {
    await Promise.all(
      [...new Set(types)].flatMap((type) => {
        const definition = this.definitions.get(type);
        if (!definition) return [];
        const wanted =
          surfaces ?? (Object.keys(definition.load) as FieldSurface[]);
        return wanted.map((surface) => this.load(definition, surface));
      }),
    );
  }

  find(type: string, surface: FieldSurface): Type<unknown> | undefined {
    return this.loaded().get(`${type}/${surface}`);
  }

  private load(
    definition: FieldDefinition,
    surface: FieldSurface,
  ): Promise<void> {
    const key: Key = `${definition.type}/${surface}`;
    const loading =
      this.loading.get(key) ?? this.fetch(key, definition.load[surface]);
    this.loading.set(key, loading);
    return loading;
  }

  private async fetch(
    key: Key,
    load: () => Promise<Type<unknown>>,
  ): Promise<void> {
    try {
      const component = await load();
      this.loaded.update((loaded) => new Map(loaded).set(key, component));
      if (this.isServer) this.transfer.set(DRAWN, [...this.loaded().keys()]);
    } catch (error) {
      // The plain version stays on screen, and a download can work later.
      this.loading.delete(key);
      this.errors.handleError(error);
    }
  }
}
