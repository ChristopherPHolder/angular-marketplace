import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { LayoutRegistry } from '@marketplace/core/layout/util';
import { provideLanguagesFake } from '@marketplace/core/localization/testing';
import { provideUploadsFake } from '@marketplace/core/media/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { User } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';

/** Ada is signed in. `UserRepositoryFake` knows what became of her profile. */
export function provideProfileFakes(
  profile: Partial<User> = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideRouter([{ path: '**', children: [] }]),
    provideSignedInUser({ id: 'demo:1', name: 'Ada Buyer', permissions: [] }),
    provideLanguagesFake(),
    provideUploadsFake(),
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
    provideUserRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(UserRepositoryFake).setUsers([
        userMother.build({ id: 'demo:1', name: 'Ada Buyer', ...profile }),
      ]);
    }),
  ]);
}
