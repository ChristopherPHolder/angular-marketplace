import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ContractRepository } from '@marketplace/entities/contract/data-access';
import {
  ContractRepositoryFake,
  contractMother,
} from '@marketplace/entities/contract/testing';
import { RenewalsStore } from '@marketplace/quoting/renewals/data-access';
import { provideRenewalsFakes } from './provide-renewals-fakes';

describe(provideRenewalsFakes, () => {
  it('starts with a few contracts', async () => {
    TestBed.configureTestingModule({
      providers: [provideRenewalsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(RenewalsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideRenewalsFakes({
          contracts: [contractMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ContractRepositoryFake).getContracts()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideRenewalsFakes()] });
    TestBed.inject(ContractRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ContractRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
