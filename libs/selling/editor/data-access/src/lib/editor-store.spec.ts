import { TestBed } from '@angular/core/testing';
import {
  listingMother,
  ListingRepositoryFake,
} from '@marketplace/entities/listing/testing';
import { Listing } from '@marketplace/entities/listing/model';
import { Notifications } from '@marketplace/core/notifications/util';
import { EMPTY_EDITOR, editorValuesOf } from '@marketplace/selling/editor/util';
import { provideInventoryFakes } from '@marketplace/selling/inventory/testing';
import { CategoryRepository } from '@marketplace/entities/category/data-access';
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

    expect(listingFake.getListings()).toMatchObject([
      { title: 'Harbour lamp', status: 'draft' },
    ]);
  });

  it('hands a new one in to us, and says so', async () => {
    const { store, listingFake } = createStore();
    const heard = TestBed.runInInjectionContext(() =>
      TestBed.inject(Notifications).about('listing.published'),
    );

    await store.publish(LAMP);

    expect(listingFake.getListings()).toMatchObject([{ status: 'review' }]);
    expect(heard()).toBeTruthy();
  });

  it('sends only what is different', async () => {
    const listing = listingMother.build({ title: 'Lamp', quantity: 3 });
    const { store, listingFake } = createStore([listing]);
    const before = editorValuesOf(listing);
    // Somebody bought one in the meantime.
    listingFake.setListings([{ ...listing, quantity: 2 }]);

    await store.save(listing, before, { ...before, title: 'Harbour lamp' });

    expect(listingFake.getListings()).toMatchObject([
      { title: 'Harbour lamp', quantity: 2 },
    ]);
  });

  it('hands in one that came back', async () => {
    const listing = listingMother.build({ status: 'rejected' });
    const { store, listingFake } = createStore([listing]);

    await store.handIn(listing);

    expect(listingFake.getListings()).toMatchObject([{ status: 'review' }]);
  });

  it('says which rows of a file didn’t work', async () => {
    const { store, listingFake } = createStore();
    listingFake.refuse(500);

    await expect(store.addAll([LAMP, LAMP], 'draft')).resolves.toEqual([0, 1]);

    listingFake.refuse();
    await expect(store.addAll([LAMP, LAMP], 'draft')).resolves.toEqual([]);
  });

  it('offers every category, and never asks for more than the server gives', async () => {
    const { store } = createStore();
    const fake = TestBed.inject(CategoryRepositoryFake);
    fake.setCategories(categoryMother.list(130));
    const asked = vi.spyOn(TestBed.inject(CategoryRepository), 'list');

    const categories = TestBed.runInInjectionContext(() => store.categories());

    await expect.poll(() => categories.value()?.length).toBe(130);
    expect(
      asked.mock.calls.filter(([request]) => (request?.pageSize ?? 0) > 100),
    ).toEqual([]);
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
