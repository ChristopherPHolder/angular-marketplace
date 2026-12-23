import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { LocalRulesStore } from '@marketplace/cross-border/local-rules/data-access';
import { PolicyRepository } from '@marketplace/entities/policy/data-access';
import {
  PolicyRepositoryFake,
  policyMother,
} from '@marketplace/entities/policy/testing';
import { provideLocalRulesFakes } from './provide-local-rules-fakes';

describe(provideLocalRulesFakes, () => {
  it('starts with a few policies', async () => {
    TestBed.configureTestingModule({
      providers: [provideLocalRulesFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(LocalRulesStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideLocalRulesFakes({
          policies: [policyMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(PolicyRepositoryFake).getPolicies()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideLocalRulesFakes()] });
    TestBed.inject(PolicyRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PolicyRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
