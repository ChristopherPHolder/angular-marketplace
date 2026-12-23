import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { ConfigurationLayer } from '@marketplace/core/configuration/util';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';

/** A market to test in: `providers: [provideFeesFakes({ language: 'de' })]`. */
export function provideFeesFakes(
  market: ConfigurationLayer = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels', ...market }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['earnings.fees.view', 'earnings.fees.manage'],
    }),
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
