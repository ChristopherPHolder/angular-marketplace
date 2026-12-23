import { TestBed } from '@angular/core/testing';
import { UserRepository } from '@marketplace/entities/user/data-access';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { ColleaguesStore } from '@marketplace/staff/colleagues/data-access';
import { provideColleaguesFakes } from './provide-colleagues-fakes';

describe(provideColleaguesFakes, () => {
  it('starts with a few people', async () => {
    TestBed.configureTestingModule({ providers: [provideColleaguesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ColleaguesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideColleaguesFakes({ users: [userMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(UserRepositoryFake).getUsers()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideColleaguesFakes()] });
    TestBed.inject(UserRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(UserRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
