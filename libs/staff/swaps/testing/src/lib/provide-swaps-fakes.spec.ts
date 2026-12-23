import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { ShiftRepository } from '@marketplace/entities/shift/data-access';
import {
  ShiftRepositoryFake,
  shiftMother,
} from '@marketplace/entities/shift/testing';
import { SwapsStore } from '@marketplace/staff/swaps/data-access';
import { provideSwapsFakes } from './provide-swaps-fakes';

describe(provideSwapsFakes, () => {
  it('starts with a few shifts', async () => {
    TestBed.configureTestingModule({
      providers: [provideSwapsFakes(), provideApiClientFake()],
    });

    const page = TestBed.runInInjectionContext(() =>
      TestBed.inject(SwapsStore).list(),
    );

    await expect.poll(() => page.value()?.total).toBe(5);
  });

  it('knows only what the test told it', () => {
    TestBed.configureTestingModule({
      providers: [
        provideSwapsFakes({ shifts: [shiftMother.build({ id: 'demo:9' })] }),
      ],
    });

    expect(TestBed.inject(ShiftRepositoryFake).getShifts()).toMatchObject([
      { id: 'demo:9' },
    ]);
  });

  it('can be told to fail', async () => {
    TestBed.configureTestingModule({ providers: [provideSwapsFakes()] });
    TestBed.inject(ShiftRepositoryFake).refuse(503);

    await expect(
      TestBed.inject(ShiftRepository).get('demo:1'),
    ).rejects.toMatchObject({ status: 503 });
  });
});
