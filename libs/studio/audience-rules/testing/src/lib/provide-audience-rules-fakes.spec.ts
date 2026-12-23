import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { UserRepository } from '@marketplace/entities/user/data-access';
import {
  UserRepositoryFake,
  userMother,
} from '@marketplace/entities/user/testing';
import { AudienceRulesStore } from '@marketplace/studio/audience-rules/data-access';
import { provideAudienceRulesFakes } from './provide-audience-rules-fakes';

describe(provideAudienceRulesFakes, () => {
  it('starts with a few people', async () => {
    TestBed.configureTestingModule({
      providers: [provideAudienceRulesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(AudienceRulesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideAudienceRulesFakes({
          users: [userMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(UserRepositoryFake).getUsers()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({
      providers: [provideAudienceRulesFakes()],
    });
    TestBed.inject(UserRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(UserRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
