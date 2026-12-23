import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ShiftRepositoryFake,
  provideShiftRepositoryFake,
  shiftMother,
} from '@marketplace/entities/shift/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { ShiftsStore } from './shifts-store';

describe(ShiftsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, shiftFake } = createStore();
    shiftFake.setShifts(shiftMother.list(3));
    const page = TestBed.runInInjectionContext(() => store.list());
    await expect.poll(() => page.value()?.total).toBe(3);

    await store.remove(['demo:1', 'demo:3']);

    await expect
      .poll(() => page.value()?.items.map(({ id }) => id))
      .toEqual(['demo:2']);
  });

  it('offers only the steps that make sense now', () => {
    const { store } = createStore();

    expect(store.steps(shiftMother.build({ status: 'open' }))).toContainEqual({
      value: 'cancelled',
      label: 'Cancel',
      isFinal: true,
    });
    expect(store.steps(shiftMother.build({ status: 'done' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, shiftFake } = createStore();
    const shift = shiftMother.build({ status: 'open' });
    shiftFake.setShifts([shift]);

    await expect(store.move(shift, 'cancelled')).resolves.toMatchObject({
      status: 'cancelled',
    });

    expect(shiftFake.getShifts()).toMatchObject([{ status: 'cancelled' }]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideShiftRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(ShiftsStore),
      shiftFake: TestBed.inject(ShiftRepositoryFake),
    };
  }
});
