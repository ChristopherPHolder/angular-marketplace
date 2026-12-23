import { TestBed } from '@angular/core/testing';
import { LotRepository } from '@marketplace/entities/lot/data-access';
import {
  LotRepositoryFake,
  lotMother,
} from '@marketplace/entities/lot/testing';
import { TodayStore } from '@marketplace/saleroom/today/data-access';
import { provideTodayFakes } from './provide-today-fakes';

describe(provideTodayFakes, () => {
  it('starts with a few lots', async () => {
    TestBed.configureTestingModule({ providers: [provideTodayFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TodayStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTodayFakes({ lots: [lotMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(LotRepositoryFake).getLots()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideTodayFakes()] });
    TestBed.inject(LotRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(LotRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
