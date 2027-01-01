import { isPlatformServer } from '@angular/common';
import {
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
  LayoutDefinition,
  LayoutKind,
  LayoutRegistry,
} from '@marketplace/core/layout/util';

export const LAYOUT_DEFINITIONS = new InjectionToken<
  readonly (readonly LayoutDefinition[])[]
>('LayoutDefinitions');

type Key = `${LayoutKind}/${string}`;

const DRAWN = makeStateKey<readonly Key[]>('core-layouts');

@Service({ autoProvided: false })
export class LazyLayoutRegistry extends LayoutRegistry {
  private readonly definitions = new Map(
    inject(LAYOUT_DEFINITIONS)
      .flat()
      .map((definition) => [
        `${definition.kind}/${definition.name}`,
        definition,
      ]),
  );
  private readonly loading = new Map<Key, Promise<Type<unknown>>>();
  private readonly loaded = signal<ReadonlyMap<Key, Type<unknown>>>(new Map());
  private readonly transfer = inject(TransferState);
  private readonly isServer = isPlatformServer(inject(PLATFORM_ID));

  /** Begins with what the server drew, before the router asks for it. */
  loadDrawn(): void {
    for (const key of this.transfer.get(DRAWN, [])) {
      // The router asks again, and is the one to say when it fails.
      this.loadAs(key).catch(() => undefined);
    }
  }

  exists(kind: LayoutKind, name: string): boolean {
    return this.definitions.has(`${kind}/${name}`);
  }

  load(kind: LayoutKind, name: string): Promise<Type<unknown>> {
    return this.loadAs(`${kind}/${name}`);
  }

  find(kind: LayoutKind, name: string): Type<unknown> | undefined {
    return this.loaded().get(`${kind}/${name}`);
  }

  private loadAs(key: Key): Promise<Type<unknown>> {
    const loading = this.loading.get(key) ?? this.fetch(key);
    this.loading.set(key, loading);
    return loading;
  }

  private async fetch(key: Key): Promise<Type<unknown>> {
    const definition = this.definitions.get(key);
    if (!definition) throw new Error(`There is no layout "${key}"`);
    try {
      const layout = await definition.load();
      this.loaded.update((loaded) => new Map(loaded).set(key, layout));
      // Sorted, because the same page has to be the same each time.
      if (this.isServer) {
        this.transfer.set(DRAWN, [...this.loaded().keys()].sort());
      }
      return layout;
    } catch (error) {
      // The next page that needs it tries again.
      this.loading.delete(key);
      throw error;
    }
  }
}
