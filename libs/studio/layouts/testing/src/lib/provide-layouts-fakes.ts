import { EnvironmentProviders } from '@angular/core';
import { MarketsSeed } from '@marketplace/studio/markets/testing';
import { provideWidgetLibraryFakes } from '@marketplace/studio/widget-library/testing';

/** A market with one page that has widgets, and one nobody arranged. */
export function provideLayoutsFakes(seed?: MarketsSeed): EnvironmentProviders {
  return provideWidgetLibraryFakes(seed);
}
