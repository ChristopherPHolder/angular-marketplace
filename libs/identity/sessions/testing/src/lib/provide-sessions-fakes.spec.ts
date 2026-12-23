import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { UserRepository } from '@marketplace/entities/user/data-access';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { SessionsStore } from '@marketplace/identity/sessions/data-access';
import { provideSessionsFakes } from './provide-sessions-fakes';

describe(provideSessionsFakes, () => {
  it('starts with a few people', async () => {
    TestBed.configureTestingModule({
      providers: [provideSessionsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SessionsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSessionsFakes({ users: [userMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(UserRepositoryFake).getUsers()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSessionsFakes()] });
    TestBed.inject(UserRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(UserRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
