import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { AbuseReport } from '@marketplace/entities/abuse-report/model';
import {
  AbuseReportRepositoryFake,
  abuseReportMother,
  provideAbuseReportRepositoryFake,
} from '@marketplace/entities/abuse-report/testing';
import { LiveShow } from '@marketplace/entities/live-show/model';
import {
  LiveShowRepositoryFake,
  liveShowMother,
  provideLiveShowRepositoryFake,
} from '@marketplace/entities/live-show/testing';

/** What there is. A few believable ones of each, unless a test says otherwise. */
export interface ModerationSeed {
  readonly liveShows?: readonly LiveShow[];
  readonly abuseReports?: readonly AbuseReport[];
}

/**
 * A market with a backend that lives in memory:
 * `providers: [provideModerationFakes({ abuseReports: [] })]`. Ask the fakes for more, such as
 * `TestBed.inject(LiveShowRepositoryFake).refuse(500)`.
 */
export function provideModerationFakes(
  seed: ModerationSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:1',
      name: 'Ada Buyer',
      permissions: ['live.moderation.view', 'live.moderation.manage'],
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
    provideLiveShowRepositoryFake(),
    provideAbuseReportRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(LiveShowRepositoryFake).setLiveShows(
        seed.liveShows ?? liveShowMother.list(5),
      );
      inject(AbuseReportRepositoryFake).setAbuseReports(
        seed.abuseReports ?? abuseReportMother.list(5),
      );
    }),
  ]);
}
