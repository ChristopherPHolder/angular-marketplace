import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { SavedStore } from '@marketplace/discovery/saved/data-access';
import { provideSavedFakes } from '@marketplace/discovery/saved/testing';
import { listingTitle } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { FavouritesPage } from '../favourites-page/favourites-page';

describe(FavouritesPage, () => {
  it('starts with a hint', async () => {
    openPage();

    expect(await screen.findByText('Nothing saved yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('shows what was saved, and lets go of it', async () => {
    const store = openPage();
    store.toggle('demo:2');
    const title = listingTitle(listingMother.list(5)[1]);
    expect((await screen.findAllByText(title)).length).toBeGreaterThan(0);

    await userEvent.click(screen.getByRole('button', { name: 'Let go' }));

    expect(await screen.findByText('Nothing saved yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('finds one again by its name', async () => {
    const store = openPage();
    store.toggle('demo:1');
    store.toggle('demo:2');
    const [first, second] = listingMother.list(5).map(listingTitle);
    await screen.findAllByText(first);

    await userEvent.type(await screen.findByRole('searchbox'), second);

    await expect.poll(() => screen.queryAllByText(first)).toEqual([]);
    expect(screen.getAllByText(second).length).toBeGreaterThan(0);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideSavedFakes(),
        provideBrowserStorageFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(FavouritesPage);
    return TestBed.inject(SavedStore);
  }
});
