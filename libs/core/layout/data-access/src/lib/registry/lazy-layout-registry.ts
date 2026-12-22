import { InjectionToken, Service, Type, inject, signal } from '@angular/core';
import {
  LayoutDefinition,
  LayoutKind,
  LayoutRegistry,
} from '@marketplace/core/layout/util';

export const LAYOUT_DEFINITIONS = new InjectionToken<
  readonly (readonly LayoutDefinition[])[]
>('LayoutDefinitions');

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
  private readonly loading = new Map<string, Promise<Type<unknown>>>();
  private readonly loaded = signal<ReadonlyMap<string, Type<unknown>>>(
    new Map(),
  );

  exists(kind: LayoutKind, name: string): boolean {
    return this.definitions.has(`${kind}/${name}`);
  }

  load(kind: LayoutKind, name: string): Promise<Type<unknown>> {
    const key = `${kind}/${name}`;
    const loading = this.loading.get(key) ?? this.fetch(key);
    this.loading.set(key, loading);
    return loading;
  }

  find(kind: LayoutKind, name: string): Type<unknown> | undefined {
    return this.loaded().get(`${kind}/${name}`);
  }

  private async fetch(key: string): Promise<Type<unknown>> {
    const definition = this.definitions.get(key);
    if (!definition) throw new Error(`There is no layout "${key}"`);
    try {
      const layout = await definition.load();
      this.loaded.update((loaded) => new Map(loaded).set(key, layout));
      return layout;
    } catch (error) {
      // The next page that needs it tries again.
      this.loading.delete(key);
      throw error;
    }
  }
}
