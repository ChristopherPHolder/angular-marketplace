import { TestBed } from '@angular/core/testing';
import { ShiftRepository } from '@marketplace/entities/shift/data-access';
import {
  ShiftRepositoryFake,
  shiftMother,
} from '@marketplace/entities/shift/testing';
import { TodayStore } from '@marketplace/staff/today/data-access';
import { provideTodayFakes } from './provide-today-fakes';

describe(provideTodayFakes, () => {
  it('starts with a few shifts', async () => {
    TestBed.configureTestingModule({ providers: [provideTodayFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(TodayStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideTodayFakes({ shifts: [shiftMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(ShiftRepositoryFake).getShifts()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideTodayFakes()] });
    TestBed.inject(ShiftRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ShiftRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
