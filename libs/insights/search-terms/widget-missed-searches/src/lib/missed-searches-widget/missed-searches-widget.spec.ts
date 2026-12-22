import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SearchTermsSeed,
  provideSearchTermsFakes,
} from '@marketplace/insights/search-terms/testing';
import { MissedSearchesOptions } from '../missed-searches-options';
import { MissedSearchesSettings } from '../missed-searches-settings/missed-searches-settings';
import { MissedSearchesWidget } from '../missed-searches-widget/missed-searches-widget';

const path = 'reports/missed-searches/by/term';
const answer = [
  { label: 'Harbour', value: 42 },
  { label: 'Orchard', value: 80 },
  { label: 'Station', value: 12 },
  { label: 'Market', value: 5 },
];

describe(MissedSearchesWidget, () => {
  it('starts with the most', async () => {
    mountMissedSearches();

    const [first] = await screen.findAllByRole('rowheader');
    expect(first.textContent).toContain('Orchard');
  });

  it('shows no more than the market wants', async () => {
    mountMissedSearches({ options: { count: 2 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(2);
  });

  it('can be tried again when the numbers don’t come', async () => {
    const api = mountMissedSearches();
    api.fail('GET', path, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(path, answer);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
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

  function mountMissedSearches({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: SearchTermsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideSearchTermsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet(path, answer);
    TestBed.createComponent(MissedSearchesWidget);
    return api;
  }

  function mountSettings(options: Partial<MissedSearchesOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<MissedSearchesOptions>) => void>();
    TestBed.createComponent(MissedSearchesSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
