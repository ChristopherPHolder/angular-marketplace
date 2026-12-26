import { TestBed } from '@angular/core/testing';
import {
  listingMother,
  ListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { Listing } from '@marketplace/entities/listing/model';
import { Notifications } from '@marketplace/core/notifications/util';
import { EMPTY_EDITOR, editorValuesOf } from '@marketplace/selling/editor/util';
import { provideInventoryFakes } from '@marketplace/selling/inventory/testing';
import {
  CategoryRepositoryFake,
  categoryMother,
  provideCategoryRepositoryFake,
} from '@marketplace/entities/category/testing';
import { EditorStore } from './editor-store';

const LAMP = {
  ...EMPTY_EDITOR,
  type: 'lamp',
  title: ' Harbour lamp ',
  amount: 80,
};

describe(EditorStore, () => {
  it('keeps something unfinished as a draft', async () => {
    const { store, listingFake } = createStore();

    await store.keep(LAMP);

    expect(listingFake.all()).toMatchObject([
      { title: 'Harbour lamp', status: 'draft' },
    ]);
  });

  it('hands a new one in to us, and says so', async () => {
    const { store, listingFake } = createStore();
    const heard = TestBed.runInInjectionContext(() =>
      TestBed.inject(Notifications).about('listing.published'),
    );

    await store.publish(LAMP);

    expect(listingFake.all()).toMatchObject([{ status: 'review' }]);
    expect(heard()).toBeTruthy();
  });

  it('sends only what is different', async () => {
    const listing = listingMother.build({ title: 'Lamp', quantity: 3 });
    const { store, listingFake } = createStore([listing]);
    const before = editorValuesOf(listing);
    // Somebody bought one in the meantime.
    listingFake.set([{ ...listing, quantity: 2 }]);

    await store.save(listing, before, { ...before, title: 'Harbour lamp' });

    expect(listingFake.all()).toMatchObject([
      { title: 'Harbour lamp', quantity: 2 },
    ]);
  });

  it('hands in one that came back', async () => {
    const listing = listingMother.build({ status: 'rejected' });
    const { store, listingFake } = createStore([listing]);

    await store.handIn(listing);

    expect(listingFake.all()).toMatchObject([{ status: 'review' }]);
  });

  it('says which rows of a file didn’t work', async () => {
    const { store, listingFake } = createStore();
    listingFake.refuse(500);

    await expect(store.addAll([LAMP, LAMP], 'draft')).resolves.toEqual([0, 1]);

    listingFake.refuse();
    await expect(store.addAll([LAMP, LAMP], 'draft')).resolves.toEqual([]);
  });

  it('offers every category, also more than the server gives at once', async () => {
    const { store } = createStore();
    TestBed.inject(CategoryRepositoryFake).set(categoryMother.list(130));

    const categories = TestBed.runInInjectionContext(() => store.categories());

    await expect.poll(() => categories.value()).toHaveLength(130);
  });

  function createStore(listings: readonly Listing[] = []) {
    TestBed.configureTestingModule({
      providers: [
        provideInventoryFakes({ listings }),
        provideCategoryRepositoryFake(),
      ],
    });
    return {
      store: TestBed.inject(EditorStore),
      listingFake: TestBed.inject(ListingRepositoryFake),
    };
  }
});
