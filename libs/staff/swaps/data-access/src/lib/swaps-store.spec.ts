import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ShiftRepositoryFake,
  provideShiftRepositoryFake,
  shiftMother,
} from '@marketplace/entities/shift/testing';
import { provideUserRepositoryFake } from '@marketplace/entities/user/testing';
import { SwapsStore } from './swaps-store';

describe(SwapsStore, () => {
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

    expect(
      store.steps(shiftMother.build({ status: 'planned' })),
    ).toContainEqual({ value: 'confirmed', label: 'Confirm' });
    expect(store.steps(shiftMother.build({ status: 'open' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, shiftFake } = createStore();
    const shift = shiftMother.build({ status: 'planned' });
    shiftFake.setShifts([shift]);

    await expect(store.move(shift, 'confirmed')).resolves.toMatchObject({
      status: 'confirmed',
    });

    expect(shiftFake.getShifts()).toMatchObject([{ status: 'confirmed' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send('offer-a-shift', { note: 'Tuesday, please' }, 'demo:7');

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'staff/swaps/offer-a-shift',
          about: 'demo:7',
          answers: { note: 'Tuesday, please' },
        },
      },
    ]);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideShiftRepositoryFake(),
        provideUserRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(SwapsStore),
      api: TestBed.inject(ApiClientFake),
      shiftFake: TestBed.inject(ShiftRepositoryFake),
    };
  }
});
