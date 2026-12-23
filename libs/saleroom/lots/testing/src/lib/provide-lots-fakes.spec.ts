import { TestBed } from '@angular/core/testing';
import { LotRepository } from '@marketplace/entities/lot/data-access';
import {
  LotRepositoryFake,
  lotMother,
} from '@marketplace/entities/lot/testing';
import { LotsStore } from '@marketplace/saleroom/lots/data-access';
import { provideLotsFakes } from './provide-lots-fakes';

describe(provideLotsFakes, () => {
  it('starts with a few lots', async () => {
    TestBed.configureTestingModule({ providers: [provideLotsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(LotsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideLotsFakes({ lots: [lotMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(LotRepositoryFake).getLots()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideLotsFakes()] });
    TestBed.inject(LotRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(LotRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
