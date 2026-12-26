import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { SavedStore } from '@marketplace/discovery/saved/data-access';
import { provideSavedFakes } from '@marketplace/discovery/saved/testing';
import { SELLER_KIND } from '@marketplace/entities/seller/model';
import { sellerMother } from '@marketplace/entities/seller/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { SavedSellersPage } from '../saved-sellers-page/saved-sellers-page';

describe(SavedSellersPage, () => {
  it('starts with a hint', async () => {
    openPage();

    expect(await screen.findByText('Nothing saved yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('shows what was saved, and lets go of it', async () => {
    const store = openPage();
    store.toggleSeller('demo:2');
    const title = SELLER_KIND.titleOf(sellerMother.list(5)[1]);
    expect((await screen.findAllByText(title)).length).toBeGreaterThan(0);

    await userEvent.click(screen.getByRole('button', { name: 'Let go' }));

    expect(await screen.findByText('Nothing saved yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('finds one again by its name', async () => {
    const store = openPage();
    store.toggleSeller('demo:1');
    store.toggleSeller('demo:2');
    const [first, second] = sellerMother.list(5).map(SELLER_KIND.titleOf);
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
    TestBed.createComponent(SavedSellersPage);
    return TestBed.inject(SavedStore);
  }
});
