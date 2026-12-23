import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import {
  provideSignedInUser,
  userMother,
} from '@marketplace/core/session/testing';
import {
  bookingMother,
  provideBookingRepositoryFake,
} from '@marketplace/entities/booking/testing';
import { provideListingRepositoryFake } from '@marketplace/entities/listing/testing';
import { provideQuoteRepositoryFake } from '@marketplace/entities/quote/testing';
import { InspectionStore } from './inspection-store';

const API = 'markets/wheels/areas/services';
const WISH = {
  plan: 'look',
  listingId: 'demo:7',
  day: '2026-03-10',
  time: '09:30',
};

describe(InspectionStore, () => {
  it('books what somebody chose', async () => {
    const { store, api } = setUp(userMother.buyer());
    api.onPost(`${API}/inspections`, bookingMother.build({ id: 'demo:new' }));

    const booking = await store.book(WISH);

    expect(booking?.id).toBe('demo:new');
    expect(api.writes).toMatchObject([{ body: WISH }]);
  });

  it('asks who it is before it books', async () => {
    const { store, api, router } = setUp();

    expect(await store.book(WISH)).toBeUndefined();
    expect(router.url).toContain('sign-in');
    expect(api.writes).toEqual([]);
  });

  it('says that there is no report yet', async () => {
    const { store, api } = setUp(userMother.buyer());
    api.fail('GET', `${API}/inspections/demo:5/report`, 404);

    const report = TestBed.runInInjectionContext(() =>
      store.report(() => 'demo:5'),
    );

    await expect.poll(() => report.value()).toBeNull();
  });

  function setUp(user?: ReturnType<typeof userMother.buyer>) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels' }),
        ...(user ? [provideSignedInUser(user)] : []),
        provideApiClientFake(),
        provideBookingRepositoryFake(),
        provideListingRepositoryFake(),
        provideQuoteRepositoryFake(),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    return {
      store: TestBed.inject(InspectionStore),
      api: TestBed.inject(ApiClientFake),
      router: TestBed.inject(Router),
    };
  }
});
