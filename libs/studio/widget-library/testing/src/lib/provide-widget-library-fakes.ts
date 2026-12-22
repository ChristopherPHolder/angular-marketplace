import {
  Component,
  EnvironmentProviders,
  inject,
  input,
  makeEnvironmentProviders,
  output,
  provideEnvironmentInitializer,
} from '@angular/core';
import { Options } from '@marketplace/core/configuration/util';
import {
  BuildingBlocksFake,
  MarketsSeed,
  provideMarketsFakes,
} from '@marketplace/studio/markets/testing';

/** The form of the gallery: a press asks for square pictures. */
@Component({
  selector: 'studio-settings-fake',
  template: `<button type="button" (click)="optionsChange.emit({ ratio: '1' })">
    Square, not {{ options()['ratio'] ?? 'chosen' }}
  </button>`,
})
export class SettingsFake {
  readonly options = input<Options>({});
  readonly optionsChange = output<Options>();
}

/** A market with two widgets to choose from. Only the gallery has options. */
export function provideWidgetLibraryFakes(
  seed?: MarketsSeed,
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarketsFakes(seed),
    provideEnvironmentInitializer(() =>
      inject(BuildingBlocksFake).setWidgetSettings(
        'listing/details/gallery',
        SettingsFake,
      ),
    ),
  ]);
}
