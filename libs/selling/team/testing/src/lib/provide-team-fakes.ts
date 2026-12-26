import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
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
    provideNoLayouts(),
    TeamStoreFake,
    { provide: TeamStore, useExisting: TeamStoreFake },
  ]);
}
