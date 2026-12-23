import { TestBed } from '@angular/core/testing';
import { ReferralsStore } from '@marketplace/account/referrals/data-access';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { UserRepository } from '@marketplace/entities/user/data-access';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { provideReferralsFakes } from './provide-referrals-fakes';

describe(provideReferralsFakes, () => {
  it('starts with a few people', async () => {
    TestBed.configureTestingModule({
      providers: [provideReferralsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ReferralsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideReferralsFakes({ users: [userMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(UserRepositoryFake).getUsers()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideReferralsFakes()] });
    TestBed.inject(UserRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(UserRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
