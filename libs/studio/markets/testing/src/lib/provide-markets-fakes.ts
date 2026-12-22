import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import {
  marketMother,
  provideMarket,
} from '@marketplace/core/configuration/testing';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { ErrorReporter } from '@marketplace/core/errors/util';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import {
  BuildingBlocks,
  MarketSummary,
  Preset,
} from '@marketplace/studio/markets/data-access';
import { BuildingBlocksFake } from './building-blocks.fake';
import { StudioBackendFake } from './studio-backend.fake';

export interface MarketsSeed {
  /** On top of a market that sells sneakers. */
  readonly configuration?: ConfigurationLayer;
  /** Everything in the studio, unless a test says otherwise. */
  readonly permissions?: readonly string[];
}

const DOMAINS =
  'markets themes layouts widget-library catalog navigation texts modules publishing presets interactions notification-rules experiments selling-rules legal web-addresses';
const EVERYTHING = DOMAINS.split(' ').flatMap((domain) => [
  `studio.${domain}.view`,
  `studio.${domain}.manage`,
]);

const MARKETS: readonly MarketSummary[] = [
  {
    market: 'sneakers',
    name: 'Sole Trade',
    description: 'Rare sneakers, checked by hand.',
    preset: 'clean shop',
    language: 'en',
    theme: { 'color-primary': '#0f766e' },
  },
  {
    market: 'homes',
    name: 'Hearth',
    description: 'Homes to buy and to rent.',
    preset: 'map first',
    language: 'de',
    theme: { 'color-primary': '#7c2d12' },
  },
];

const PRESETS: readonly Preset[] = [
  {
    name: 'app-like',
    about: 'Bottom tabs and swiping.',
    configuration: {
      frame: 'bottom-tabs',
      pages: {
        'discovery/landing/landing': { template: 'endless-feed', slots: {} },
      },
      interactions: { 'opening-a-listing': 'side-panel' },
    },
  },
];

/**
 * The studio of a market whose backend lives in memory:
 * `providers: [provideMarketsFakes({ configuration: { theme: {} } })]`.
 */
export function provideMarketsFakes({
  configuration = {},
  permissions = EVERYTHING,
}: MarketsSeed = {}): EnvironmentProviders {
  const sneakers = marketMother.sneakers(configuration);
  // The backend always names the modules nobody can switch off as well.
  const market = {
    ...sneakers,
    modules: [...sneakers.modules, 'listing/details'],
  };
  return makeEnvironmentProviders([
    provideMarket(market),
    provideSignedInUser({ id: 'demo:3', name: 'Ada Field', permissions }),
    provideTrackerFake(),
    { provide: ErrorReporter, useValue: { report: () => undefined } },
    provideWidgetRegistryFake(),
    provideApiClientFake(),
    StudioBackendFake,
    BuildingBlocksFake,
    { provide: BuildingBlocks, useExisting: BuildingBlocksFake },
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
    provideEnvironmentInitializer(() => {
      inject(StudioBackendFake).start(market);
      inject(ApiClientFake).onGet('markets', MARKETS).onGet('presets', PRESETS);
    }),
  ]);
}
