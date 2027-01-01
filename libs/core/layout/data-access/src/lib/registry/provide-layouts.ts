import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import {
  LayoutDefinition,
  LayoutRegistry,
} from '@marketplace/core/layout/util';
import { LAYOUT_DEFINITIONS, LazyLayoutRegistry } from './lazy-layout-registry';

/** Every frame, page template and arrangement the app knows. */
export function provideLayouts(
  definitions: readonly LayoutDefinition[],
): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: LAYOUT_DEFINITIONS, useValue: definitions, multi: true },
    LazyLayoutRegistry,
    { provide: LayoutRegistry, useExisting: LazyLayoutRegistry },
    provideEnvironmentInitializer(() => inject(LazyLayoutRegistry).loadDrawn()),
  ]);
}
