import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import {
  WidgetDefinition,
  WidgetRegistry,
} from '@marketplace/core/widgets/util';
import { LazyWidgetRegistry, WIDGET_DEFINITIONS } from './lazy-widget-registry';

/** Every widget the app knows. Can be called once per area; the lists add up. */
export function provideWidgets(
  definitions: readonly WidgetDefinition[],
): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: WIDGET_DEFINITIONS, useValue: definitions, multi: true },
    LazyWidgetRegistry,
    { provide: WidgetRegistry, useExisting: LazyWidgetRegistry },
    provideEnvironmentInitializer(() => inject(LazyWidgetRegistry).loadDrawn()),
  ]);
}
