import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { createSearchResult } from '@marketplace/core/search/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  QuerySeed,
  provideQueryFakes,
} from '@marketplace/search/query/testing';
import { SpellingCorrectionOptions } from '../spelling-correction-options';
import { SpellingCorrectionSettings } from '../spelling-correction-settings/spelling-correction-settings';
import { SpellingCorrectionWidget } from '../spelling-correction-widget/spelling-correction-widget';

describe(SpellingCorrectionWidget, () => {
  it('leads to the results for the right word', async () => {
    await mountSpellingCorrection();

    const link = await screen.findByRole('link', { name: 'Bicycle' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/search/results/results?q=Bicycle');
  });

  it('says nothing when something was found', async () => {
    const api = await mountSpellingCorrection();
    api.onGet('markets/wheels/search', createSearchResult([{ id: 'demo:1' }]));

    await TestBed.inject(Router).navigateByUrl('/?q=bakrey');

    await expect.poll(() => screen.queryByRole('link')).toBeNull();
  });

  it('says what matters', async () => {
    await mountSpellingCorrection();

    expect((await screen.findAllByText(/Bicycle/)).length).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ 'Words before the better one': 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ question: 'Something of our own' });
  });

  async function mountSpellingCorrection({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: QuerySeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideQueryFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet('markets/wheels/search', createSearchResult([]));
    api.onGet('markets/wheels/suggestions', ['Bicycle', 'Bakery']);
    await TestBed.inject(Router).navigateByUrl('/?q=bycicle');
    TestBed.createComponent(SpellingCorrectionWidget);
    return api;
  }

  function mountSettings(options: Partial<SpellingCorrectionOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<SpellingCorrectionOptions>) => void>();
    TestBed.createComponent(SpellingCorrectionSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
