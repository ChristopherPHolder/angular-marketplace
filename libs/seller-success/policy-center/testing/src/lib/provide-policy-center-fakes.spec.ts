import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PolicyRepository } from '@marketplace/entities/policy/data-access';
import {
  PolicyRepositoryFake,
  policyMother,
} from '@marketplace/entities/policy/testing';
import { PolicyCenterStore } from '@marketplace/seller-success/policy-center/data-access';
import { providePolicyCenterFakes } from './provide-policy-center-fakes';

describe(providePolicyCenterFakes, () => {
  it('starts with a few policies', async () => {
    TestBed.configureTestingModule({
      providers: [providePolicyCenterFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(PolicyCenterStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        providePolicyCenterFakes({
          policies: [policyMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(PolicyRepositoryFake).getPolicies()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [providePolicyCenterFakes()] });
    TestBed.inject(PolicyRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PolicyRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
