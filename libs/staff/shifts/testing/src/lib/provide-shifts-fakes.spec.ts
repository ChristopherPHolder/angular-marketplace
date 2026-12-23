import { TestBed } from '@angular/core/testing';
import { ShiftRepository } from '@marketplace/entities/shift/data-access';
import {
  ShiftRepositoryFake,
  shiftMother,
} from '@marketplace/entities/shift/testing';
import { ShiftsStore } from '@marketplace/staff/shifts/data-access';
import { provideShiftsFakes } from './provide-shifts-fakes';

describe(provideShiftsFakes, () => {
  it('starts with a few shifts', async () => {
    TestBed.configureTestingModule({ providers: [provideShiftsFakes()] });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(ShiftsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideShiftsFakes({ shifts: [shiftMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(ShiftRepositoryFake).getShifts()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideShiftsFakes()] });
    TestBed.inject(ShiftRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ShiftRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
