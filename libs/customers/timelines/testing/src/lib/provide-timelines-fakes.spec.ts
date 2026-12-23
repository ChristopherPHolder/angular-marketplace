import { TestBed } from '@angular/core/testing';
import { TimelinesStore } from '@marketplace/customers/timelines/data-access';
import { UserRepository } from '@marketplace/entities/user/data-access';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { provideTimelinesFakes } from './provide-timelines-fakes';

describe(provideTimelinesFakes, () => {
  it('starts with a few people', async () => {
    TestBed.configureTestingModule({ providers: [provideTimelinesFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TimelinesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTimelinesFakes({ users: [userMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(UserRepositoryFake).getUsers()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideTimelinesFakes()] });
    TestBed.inject(UserRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(UserRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
