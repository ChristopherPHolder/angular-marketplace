import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAuthenticationFake } from '@marketplace/core/authentication/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { MarketConfiguration } from '@marketplace/core/configuration/util';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';

/**
 * A market whose backend knows one account, `AuthenticationFake.ACCOUNT`. Every
 * address opens, so a test can see where somebody ends up.
 */
export function provideAccessFakes(
  configuration: Partial<MarketConfiguration> = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels', ...configuration }),
    provideRouter([{ path: '**', children: [] }]),
    provideAuthenticationFake(),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    {
      // Nobody arranged these pages, so they show only their own content.
      provide: LayoutRegistry,
      useValue: {
        find: () => undefined,
        load: () => Promise.reject(new Error('No layouts here')),
      } satisfies LayoutRegistry,
    },
  ]);
}
