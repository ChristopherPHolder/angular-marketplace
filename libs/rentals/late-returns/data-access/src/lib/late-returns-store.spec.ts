import { TestBed } from '@angular/core/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNotificationRepositoryFake } from '@marketplace/entities/notification/testing';
import {
  RentalRepositoryFake,
  provideRentalRepositoryFake,
  rentalMother,
} from '@marketplace/entities/rental/testing';
import { LateReturnsStore } from './late-returns-store';

describe(LateReturnsStore, () => {
  it('lists again after something was removed', async () => {
    const { store, rentalFake } = createStore();
    rentalFake.setRentals(rentalMother.list(3));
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
      store.steps(rentalMother.build({ status: 'reserved' })),
    ).toContainEqual({ value: 'cancelled', label: 'Cancel', isFinal: true });
    expect(store.steps(rentalMother.build({ status: 'returned' }))).toEqual([]);
  });

  it('takes a step', async () => {
    const { store, rentalFake } = createStore();
    const rental = rentalMother.build({ status: 'reserved' });
    rentalFake.setRentals([rental]);

    await expect(store.move(rental, 'cancelled')).resolves.toMatchObject({
      status: 'cancelled',
    });

    expect(rentalFake.getRentals()).toMatchObject([{ status: 'cancelled' }]);
  });

  it('sends what somebody filled in', async () => {
    const { store, api } = createStore();

    await store.send(
      'send-a-late-reminder',
      { note: 'Tuesday, please' },
      'demo:7',
    );

    expect(api.writes).toMatchObject([
      {
        path: 'markets/wheels/requests',
        body: {
          kind: 'rentals/late-returns/send-a-late-reminder',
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
        provideRentalRepositoryFake(),
        provideNotificationRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(LateReturnsStore),
      api: TestBed.inject(ApiClientFake),
      rentalFake: TestBed.inject(RentalRepositoryFake),
    };
  }
});
