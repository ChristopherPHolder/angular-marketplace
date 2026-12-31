import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideAppInitializer,
} from '@angular/core';
import { FieldDefinition, FieldRegistry } from '@marketplace/core/catalog/util';
import { FIELD_DEFINITIONS, LazyFieldRegistry } from './lazy-field-registry';

/** Every field type the app knows. Can be called more than once; the lists add up. */
export function provideFields(
  definitions: readonly FieldDefinition[],
): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: FIELD_DEFINITIONS, useValue: definitions, multi: true },
    LazyFieldRegistry,
    { provide: FieldRegistry, useExisting: LazyFieldRegistry },
    provideAppInitializer(() => inject(LazyFieldRegistry).loadDrawn()),
  ]);
}
