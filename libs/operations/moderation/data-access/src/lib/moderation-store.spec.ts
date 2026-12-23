import { TestBed } from '@angular/core/testing';
import { RecordHistoriesFake } from '@marketplace/core/activity/testing';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { HOUSE_RULES_DEFAULTS } from '@marketplace/operations/moderation/util';
import { provideModerationFakes } from '@marketplace/operations/moderation/testing';
import { HeldDecisions } from './held-decisions';
import { ModerationStore } from './moderation-store';

const LISTING = listingMother.build({ id: 'demo:1', status: 'review' });
const HISTORY = { entities: 'listings', id: 'demo:1' };

describe(ModerationStore, () => {
  it('only has what waits in its queue', async () => {
    const { store } = createStore();

    const queue = TestBed.runInInjectionContext(() => store.queue());

    await expect
      .poll(() => queue.value()?.items.map(({ id }) => id))
      .toEqual(['demo:1']);
  });

  it('tells the seller why, once it is decided', async () => {
    const { store, listings, histories } = createStore();

    await store.decide(LISTING, { value: 'rejected', words: 'Add pictures.' });

    expect(listings.getListings()[0].status).toBe('rejected');
    expect(histories.entriesOf(HISTORY)).toMatchObject([
      { kind: 'said', text: 'Add pictures.' },
    ]);
  });

  it('compares with live ones, and with everything of its seller', async () => {
    const { store } = createStore();

    const others = TestBed.runInInjectionContext(() =>
      store.others(() => LISTING),
    );

    await expect
      .poll(() =>
        others
          .value()
          ?.map(({ id }) => id)
          .toSorted(),
      )
      .toEqual(['demo:1', 'demo:2', 'demo:4']);
  });

  it('keeps the rules of the market', async () => {
    const { store } = createStore();

    const saved = await store.saveRules({
      ...HOUSE_RULES_DEFAULTS,
      fewestPictures: 3,
    });

    expect(saved.fewestPictures).toBe(3);
  });

  describe(HeldDecisions, () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('waits a moment before a decision is sent', async () => {
      const { held, listings } = createStore();

      held.hold(LISTING, { value: 'live' });
      expect(held.done()).toMatchObject([{ value: 'live' }]);
      await vi.advanceTimersByTimeAsync(3000);
      expect(listings.getListings()[0].status).toBe('review');

      await vi.advanceTimersByTimeAsync(4000);
      expect(listings.getListings()[0].status).toBe('live');
      expect(held.latest()).toBeUndefined();
    });

    it('can be taken back until then', async () => {
      const { held, listings } = createStore();
      held.hold(LISTING, { value: 'live' });

      expect(held.takeBack()).toBe(LISTING);
      await vi.advanceTimersByTimeAsync(10_000);

      expect(listings.getListings()[0].status).toBe('review');
      expect(held.done()).toEqual([]);
    });

    it('sends the one before when the next is decided', async () => {
      const { held, listings } = createStore();
      held.hold(LISTING, { value: 'live' });

      held.hold(listingMother.build({ id: 'demo:9' }), { value: 'live' });
      await vi.advanceTimersByTimeAsync(0);

      expect(listings.getListings()[0].status).toBe('live');
      expect(held.done()).toHaveLength(2);
    });

    it('sends what is left when the desk closes', async () => {
      const { held, listings } = createStore();
      held.hold(LISTING, { value: 'live' });

      TestBed.resetTestingModule();
      await vi.advanceTimersByTimeAsync(0);

      expect(listings.getListings()[0].status).toBe('live');
    });

    it('says when one did not arrive', async () => {
      const { held, listings } = createStore();
      listings.refuse(503);
      held.hold(LISTING, { value: 'live' });

      await held.send();

      expect(held.problems()).toMatchObject([{ listing: { id: 'demo:1' } }]);
      expect(held.done()).toEqual([]);
    });
  });

  function createStore() {
    const live = { status: 'live', categoryId: LISTING.categoryId } as const;
    TestBed.configureTestingModule({
      providers: [
        HeldDecisions,
        provideModerationFakes({
          listings: [
            LISTING,
            listingMother.build({ id: 'demo:2', ...live, sellerId: 'demo:9' }),
            listingMother.build({
              id: 'demo:3',
              ...live,
              sellerId: 'demo:9',
              categoryId: 'demo:other',
            }),
            listingMother.build({
              id: 'demo:4',
              status: 'rejected',
              sellerId: LISTING.sellerId,
            }),
          ],
        }),
      ],
    });
    return {
      store: TestBed.inject(ModerationStore),
      held: TestBed.inject(HeldDecisions),
      listings: TestBed.inject(ListingRepositoryFake),
      histories: TestBed.inject(RecordHistoriesFake),
    };
  }
});
