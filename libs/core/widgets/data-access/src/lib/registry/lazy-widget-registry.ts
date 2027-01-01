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
import { Options } from '@marketplace/core/configuration/util';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { Modules } from '@marketplace/core/modules/util';
import {
  WidgetDefinition,
  WidgetRegistry,
  isPreset,
  moduleOf,
} from '@marketplace/core/widgets/util';

export const WIDGET_DEFINITIONS = new InjectionToken<
  readonly (readonly WidgetDefinition[])[]
>('WidgetDefinitions');

const DRAWN = makeStateKey<readonly string[]>('core-widgets');

interface Loaded {
  readonly component: Type<unknown>;
  /** What it starts with, when it is a preset of another widget. */
  readonly options: Options;
}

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
  private readonly loaded = signal<ReadonlyMap<string, Loaded>>(new Map());
  private readonly transfer = inject(TransferState);
  private readonly isServer = isPlatformServer(inject(PLATFORM_ID));

  /**
   * Begins with what the server drew. Which widgets a page has is known much
   * later otherwise: once the router has loaded what leads there.
   */
  loadDrawn(): void {
    for (const name of this.transfer.get(DRAWN, [])) void this.load(name);
  }

  async preload(names: readonly string[]): Promise<void> {
    await Promise.all(
      [...new Set(names)]
        .filter((name) => this.modules.isOn(moduleOf(name)))
        .map((name) => this.load(name)),
    );
  }

  find(name: string): Type<unknown> | undefined {
    return this.modules.isOn(moduleOf(name))
      ? this.loaded().get(name)?.component
      : undefined;
  }

  override optionsOf(name: string): Options {
    return this.loaded().get(name)?.options ?? {};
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
      const found = await definition.load();
      const widget = isPreset(found)
        ? {
            component: await this.widgetBehind(found.like),
            options: found.options,
          }
        : { component: found, options: {} };
      this.loaded.update((loaded) => new Map(loaded).set(name, widget));
      // Sorted, because the same page has to be the same each time.
      if (this.isServer)
        this.transfer.set(DRAWN, [...this.loaded().keys()].sort());
    } catch (error) {
      // An unknown name stays unknown, but a failed download can work later.
      if (definition) this.loading.delete(name);
      this.errors.report(error, `widget ${name}`);
    }
  }

  /** A preset belongs to its own domain, so it works where the other one is switched off. */
  private async widgetBehind(name: string): Promise<Type<unknown>> {
    const found = await this.definitions.get(name)?.load();
    if (!found || isPreset(found)) {
      throw new Error(`There is no widget "${name}" to make a preset of`);
    }
    return found;
  }
}
