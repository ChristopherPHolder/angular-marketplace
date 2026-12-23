import { TestBed } from '@angular/core/testing';
import { RepairRepository } from '@marketplace/entities/repair/data-access';
import {
  RepairRepositoryFake,
  repairMother,
} from '@marketplace/entities/repair/testing';
import { TodayStore } from '@marketplace/repairs/today/data-access';
import { provideTodayFakes } from './provide-today-fakes';

describe(provideTodayFakes, () => {
  it('starts with a few repairs', async () => {
    TestBed.configureTestingModule({ providers: [provideTodayFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TodayStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTodayFakes({ repairs: [repairMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(RepairRepositoryFake).getRepairs()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideTodayFakes()] });
    TestBed.inject(RepairRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(RepairRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
