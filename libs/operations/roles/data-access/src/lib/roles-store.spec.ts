import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Notifications } from '@marketplace/core/notifications/util';
import { USER_ROLE_OPTIONS } from '@marketplace/entities/user/model';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { RolesStore } from './roles-store';

describe(RolesStore, () => {
  it('tells others about a new role, once', async () => {
    const { store, userFake } = createStore();
    const user = userMother.build({ role: USER_ROLE_OPTIONS[0].value });
    userFake.set([user]);

    const assigned = await store.assign(user, USER_ROLE_OPTIONS[1].value);
    await store.assign(assigned, USER_ROLE_OPTIONS[1].value);

    expect(userFake.all()).toMatchObject([
      { role: USER_ROLE_OPTIONS[1].value },
    ]);
    expect(TestBed.inject(Notifications).open()).toMatchObject([
      { topic: 'role.changed' },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(RolesStore),
      api: TestBed.inject(ApiClientFake),
      userFake: TestBed.inject(UserRepositoryFake),
    };
  }
});
