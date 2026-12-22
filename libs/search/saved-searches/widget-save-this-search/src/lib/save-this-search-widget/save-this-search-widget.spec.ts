import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SavedSearchesSeed,
  provideSavedSearchesFakes,
} from '@marketplace/search/saved-searches/testing';
import { SaveThisSearchOptions } from '../save-this-search-options';
import { SaveThisSearchSettings } from '../save-this-search-settings/save-this-search-settings';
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

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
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

  function mountSettings(options: Partial<SaveThisSearchOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SaveThisSearchOptions>) => void>();
    TestBed.createComponent(SaveThisSearchSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
