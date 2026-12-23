import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ContractRepository } from '@marketplace/entities/contract/data-access';
import {
  ContractRepositoryFake,
  contractMother,
} from '@marketplace/entities/contract/testing';
import { LongTermStore } from '@marketplace/rentals/long-term/data-access';
import { provideLongTermFakes } from './provide-long-term-fakes';

describe(provideLongTermFakes, () => {
  it('starts with a few contracts', async () => {
    TestBed.configureTestingModule({
      providers: [provideLongTermFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(LongTermStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideLongTermFakes({
          contracts: [contractMother.build({ id: 'demo:9' })],
        }),
      ],
    });

    expect(TestBed.inject(ContractRepositoryFake).getContracts()).toMatchObject(
      [{ id: 'demo:9' }],
    );
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideLongTermFakes()] });
    TestBed.inject(ContractRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ContractRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
