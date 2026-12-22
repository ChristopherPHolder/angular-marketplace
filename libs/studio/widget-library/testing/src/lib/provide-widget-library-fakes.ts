import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { toOptions } from '@marketplace/core/forms/util';
import { widgetSettings } from '@marketplace/core/widgets/util';
import {
  BuildingBlocksFake,
  MarketsSeed,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';

/** What can be chosen about the gallery. */
export const gallerySettingsFake = widgetSettings<{ readonly ratio: string }>(
  (options) => ({ ratio: '4 / 3', ...options }),
  [
    {
      name: 'ratio',
      label: 'Shape of the pictures',
      type: 'choice',
      options: toOptions(['4 / 3', '1']),
    },
  ],
);

/** A market with two widgets to choose from. Only the gallery has options. */
export function provideWidgetLibraryFakes(
  seed?: MarketsSeed,
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarketsFakes(seed),
    provideEnvironmentInitializer(() =>
      inject(BuildingBlocksFake).setWidgetSettings(
        'listing/details/gallery',
        gallerySettingsFake,
      ),
    ),
  ]);
}
