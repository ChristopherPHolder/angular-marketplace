import { TestBed } from '@angular/core/testing';
import { LotRepository } from '@marketplace/entities/lot/data-access';
import {
  LotRepositoryFake,
  lotMother,
} from '@marketplace/entities/lot/testing';
import { SettlementStore } from '@marketplace/saleroom/settlement/data-access';
import { provideSettlementFakes } from './provide-settlement-fakes';

describe(provideSettlementFakes, () => {
  it('starts with a few lots', async () => {
    TestBed.configureTestingModule({ providers: [provideSettlementFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SettlementStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSettlementFakes({ lots: [lotMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(LotRepositoryFake).getLots()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSettlementFakes()] });
    TestBed.inject(LotRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(LotRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
