import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { TeamStore } from '@marketplace/selling/team/data-access';
import { TEAM_PERMISSIONS, TeamStoreFake } from './team-store.fake';

export interface TeamFakesOptions {
  /** What whoever is signed in may do. Everything, unless a test says otherwise. */
  readonly permissions?: readonly string[];
}

/** A shop with three people. Ask `TeamStoreFake` for more. */
export function provideTeamFakes({
  permissions = TEAM_PERMISSIONS,
}: TeamFakesOptions = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      organization: 'Harbour Supply',
      permissions,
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
    TeamStoreFake,
    { provide: TeamStore, useExisting: TeamStoreFake },
  ]);
}
