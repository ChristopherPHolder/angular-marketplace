import { TestBed } from '@angular/core/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  ShiftRepositoryFake,
  provideShiftRepositoryFake,
  shiftMother,
} from '@marketplace/entities/shift/testing';
import { provideTaskRepositoryFake } from '@marketplace/entities/task/testing';
import { provideTicketRepositoryFake } from '@marketplace/entities/ticket/testing';
import { provideVenueEventRepositoryFake } from '@marketplace/entities/venue-event/testing';
import { provideVenueRepositoryFake } from '@marketplace/entities/venue/testing';
import { CrewStore } from './crew-store';

describe(CrewStore, () => {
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

  it('counts the ones that fit', async () => {
    const { store, shiftFake } = createStore();
    shiftFake.setShifts(shiftMother.list(4));

    const count = TestBed.runInInjectionContext(() => store.count());

    await expect.poll(count).toBe(4);
  });

  function createStore() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        provideApiClientFake(),
        provideShiftRepositoryFake(),
        provideTaskRepositoryFake(),
        provideVenueEventRepositoryFake(),
        provideVenueRepositoryFake(),
        provideTicketRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(CrewStore),
      shiftFake: TestBed.inject(ShiftRepositoryFake),
    };
  }
});
