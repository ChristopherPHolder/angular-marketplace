import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import {
  UserRepositoryFake,
  provideUserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { Profile } from './profile';

describe(Profile, () => {
  it('shows everywhere what was saved', async () => {
    const { profile, inPage } = createProfile();
    const page = inPage(() => profile.mine());
    const widget = inPage(() => profile.mine());
    await expect.poll(() => page.value()?.city).toBe('Port Alder');

    await profile.save({ city: 'Low Harbour' });

    await expect.poll(() => page.value()?.city).toBe('Low Harbour');
    await expect.poll(() => widget.value()?.city).toBe('Low Harbour');
  });

  it('changes nobody else', async () => {
    const { profile, users } = createProfile();

    await profile.save({ city: 'Low Harbour' });

    expect(users.getUsers().map(({ city }) => city)).toEqual([
      'Low Harbour',
      'Fennmoor',
    ]);
  });

  function createProfile() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket(),
        provideSignedInUser({ id: 'demo:1', name: 'Ada', permissions: [] }),
        provideUserRepositoryFake(),
      ],
    });
    const users = TestBed.inject(UserRepositoryFake);
    users.setUsers([
      userMother.build({ id: 'demo:1', city: 'Port Alder' }),
      userMother.build({ id: 'demo:2', city: 'Fennmoor' }),
    ]);
    return {
      users,
      profile: TestBed.inject(Profile),
      inPage: <T>(create: () => T) => TestBed.runInInjectionContext(create),
    };
  }
});
