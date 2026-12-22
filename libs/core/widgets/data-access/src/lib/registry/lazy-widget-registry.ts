import { InjectionToken, Service, Type, inject, signal } from '@angular/core';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { Modules } from '@marketplace/core/modules/util';
import {
  WidgetDefinition,
  WidgetRegistry,
  moduleOf,
} from '@marketplace/core/widgets/util';

export const WIDGET_DEFINITIONS = new InjectionToken<
  readonly (readonly WidgetDefinition[])[]
>('WidgetDefinitions');

@Service({ autoProvided: false })
export class LazyWidgetRegistry extends WidgetRegistry {
  private readonly modules = inject(Modules);
  private readonly errors = inject(ErrorReporter);
  private readonly definitions = new Map(
    inject(WIDGET_DEFINITIONS)
      .flat()
      .map((definition) => [definition.name, definition]),
  );
  private readonly loading = new Map<string, Promise<void>>();
  private readonly loaded = signal<ReadonlyMap<string, Type<unknown>>>(
    new Map(),
  );

  async preload(names: readonly string[]): Promise<void> {
    await Promise.all(
      [...new Set(names)]
        .filter((name) => this.modules.isOn(moduleOf(name)))
        .map((name) => this.load(name)),
    );
  }

  find(name: string): Type<unknown> | undefined {
    return this.modules.isOn(moduleOf(name))
      ? this.loaded().get(name)
      : undefined;
  }

  private load(name: string): Promise<void> {
    const loading = this.loading.get(name) ?? this.fetch(name);
    this.loading.set(name, loading);
    return loading;
  }

  private async fetch(name: string): Promise<void> {
    const definition = this.definitions.get(name);
    try {
      if (!definition) throw new Error(`There is no widget "${name}"`);
      const widget = await definition.load();
      this.loaded.update((loaded) => new Map(loaded).set(name, widget));
    } catch (error) {
      // An unknown name stays unknown, but a failed download can work later.
      if (definition) this.loading.delete(name);
      this.errors.report(error, `widget ${name}`);
    }
  }
}
