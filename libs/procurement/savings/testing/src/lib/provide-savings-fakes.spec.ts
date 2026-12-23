import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ContractRepository } from '@marketplace/entities/contract/data-access';
import {
  ContractRepositoryFake,
  contractMother,
} from '@marketplace/entities/contract/testing';
import { SavingsStore } from '@marketplace/procurement/savings/data-access';
import { provideSavingsFakes } from './provide-savings-fakes';

describe(provideSavingsFakes, () => {
  it('starts with a few contracts', async () => {
    TestBed.configureTestingModule({
      providers: [provideSavingsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SavingsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSavingsFakes({
          contracts: [contractMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ContractRepositoryFake).getContracts()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSavingsFakes()] });
    TestBed.inject(ContractRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ContractRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
