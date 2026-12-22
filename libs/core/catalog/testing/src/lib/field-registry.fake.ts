import {
  EnvironmentProviders,
  Service,
  Type,
  makeEnvironmentProviders,
  signal,
} from '@angular/core';
import { FieldRegistry, FieldSurface } from '@marketplace/core/catalog/util';

type FieldName = `${string}/${FieldSurface}`;

/** Holds the fields a test gives it, and remembers what was asked for. */
@Service({ autoProvided: false })
export class FieldRegistryFake extends FieldRegistry {
  private readonly fields = signal<Readonly<Record<string, Type<unknown>>>>({});
  private readonly asked = new Set<string>();

  /** Found at once: `setFields({ 'price/display': PriceDisplay })`. */
  setFields(fields: Readonly<Record<FieldName, Type<unknown>>>): void {
    this.fields.set(fields);
  }

  getPreloaded(): readonly string[] {
    return [...this.asked];
  }

  async preload(
    types: readonly string[],
    surfaces?: readonly FieldSurface[],
  ): Promise<void> {
    for (const type of types) {
      if (!surfaces) this.asked.add(type);
      surfaces?.forEach((surface) => this.asked.add(`${type}/${surface}`));
    }
  }

  find(type: string, surface: FieldSurface): Type<unknown> | undefined {
    return this.fields()[`${type}/${surface}`];
  }
}

export function provideFieldRegistryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    FieldRegistryFake,
    { provide: FieldRegistry, useExisting: FieldRegistryFake },
  ]);
}
