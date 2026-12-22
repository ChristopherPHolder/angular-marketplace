import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SavedSearchesSeed,
  provideSavedSearchesFakes,
} from '@marketplace/search/saved-searches/testing';
import { SaveThisSearchWidget } from '../save-this-search-widget/save-this-search-widget';

describe(SaveThisSearchWidget, () => {
  it('does it, and says so', async () => {
    mountSaveThisSearch();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save this search' }),
    );

    expect(
      await screen.findByRole('button', {
        name: 'Saved. We tell you about new ones',
      }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountSaveThisSearch();

    expect(
      (await screen.findAllByRole('button', { name: 'Save this search' }))
        .length,
    ).toBeGreaterThan(0);
  });

  function mountSaveThisSearch({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SavedSearchesSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSavedSearchesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
        provideApiClientFake(),
      ],
    });
    TestBed.createComponent(SaveThisSearchWidget);
  }
});
