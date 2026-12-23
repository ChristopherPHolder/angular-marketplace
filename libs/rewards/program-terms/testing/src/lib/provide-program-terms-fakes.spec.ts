import { TestBed } from '@angular/core/testing';
import { PolicyRepository } from '@marketplace/entities/policy/data-access';
import {
  PolicyRepositoryFake,
  policyMother,
} from '@marketplace/entities/policy/testing';
import { provideProgramTermsFakes } from './provide-program-terms-fakes';

describe(provideProgramTermsFakes, () => {
  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideProgramTermsFakes({
          policies: [policyMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(PolicyRepositoryFake).getPolicies()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideProgramTermsFakes()] });
    TestBed.inject(PolicyRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(PolicyRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
