import {
  EnvironmentProviders,
  Service,
  makeEnvironmentProviders,
} from '@angular/core';
import { KindRepositoryFake } from '@marketplace/core/kinds/testing';
import { UserRepository } from '@marketplace/entities/user/data-access';
import { User, UserDraft, USER_KIND } from '@marketplace/entities/user/model';
import { userMother } from './user.mother';

/** Keeps people in memory. Tell it what there is with `set()`. */
@Service({ autoProvided: false })
export class UserRepositoryFake extends KindRepositoryFake<User, UserDraft> {
  readonly kind = USER_KIND;
  protected readonly mother = userMother;
}

export function provideUserRepositoryFake(): EnvironmentProviders {
  return makeEnvironmentProviders([
    UserRepositoryFake,
    { provide: UserRepository, useExisting: UserRepositoryFake },
  ]);
}
