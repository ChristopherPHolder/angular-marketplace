import {
  EnvironmentProviders,
  Service,
  Type,
  makeEnvironmentProviders,
  signal,
} from '@angular/core';
import { WidgetRegistry } from '@marketplace/core/widgets/util';

/** Holds the widgets a test gives it, and remembers what was asked for. */
@Service({ autoProvided: false })
export class WidgetRegistryFake extends WidgetRegistry {
  private readonly widgets = signal<Readonly<Record<string, Type<unknown>>>>(
    {},
  );
  private readonly asked = new Set<string>();

  /** Found at once, without preloading. */
  setWidgets(widgets: Readonly<Record<string, Type<unknown>>>): void {
    this.widgets.set(widgets);
  }

  getPreloaded(): readonly string[] {
    return [...this.asked];
  }

  async preload(names: readonly string[]): Promise<void> {
    names.forEach((name) => this.asked.add(name));
  }

  find(name: string): Type<unknown> | undefined {
    return this.widgets()[name];
  }
}

export function provideWidgetRegistryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    WidgetRegistryFake,
    { provide: WidgetRegistry, useExisting: WidgetRegistryFake },
  ]);
}
