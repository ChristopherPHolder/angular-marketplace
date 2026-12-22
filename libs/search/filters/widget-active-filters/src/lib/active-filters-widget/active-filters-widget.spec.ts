import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideFieldRegistryFake } from '@marketplace/core/catalog/testing';
import { useMarket } from '@marketplace/core/configuration/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { answerSearch } from '@marketplace/core/search/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  FiltersSeed,
  provideFiltersFakes,
} from '@marketplace/search/filters/testing';
import { ActiveFiltersOptions } from '../active-filters-options';
import { ActiveFiltersSettings } from '../active-filters-settings/active-filters-settings';
import { ActiveFiltersWidget } from '../active-filters-widget/active-filters-widget';

const listings = [
  {
    ...listingMother.build({
      id: 'demo:1',
      type: 'home',
      price: { amount: 80, currency: 'EUR' },
    }),
    heating: 'Gas',
  },
  {
    ...listingMother.build({
      id: 'demo:2',
      type: 'home',
      price: { amount: 420, currency: 'EUR' },
    }),
    heating: 'Gas',
  },
  {
    ...listingMother.build({
      id: 'demo:3',
      type: 'home',
      price: { amount: 950, currency: 'EUR' },
    }),
    heating: 'Heat pump',
  },
];

describe(ActiveFiltersWidget, () => {
  it('takes one away, and leaves the others', async () => {
    await mountActiveFilters();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Price' }),
    );

    await expect.poll(() => TestBed.inject(Router).url).toBe('/?f.heating=Gas');
  });

  it('says a range in words', async () => {
    await mountActiveFilters({ url: '/?f.price=..500' });

    expect(await screen.findByText(/Up to 500/)).toBeInstanceOf(HTMLElement);
  });

  it('isn’t there when somebody sees everything', async () => {
    await mountActiveFilters({ url: '/' });

    const words = await screen.findByText('You see everything there is');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    await mountActiveFilters();

    expect((await screen.findAllByText(/Heating/)).length).toBeGreaterThan(0);
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ 'When there is nothing to show': 'say' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ whenEmpty: 'say' });
  });

  async function mountActiveFilters({
    url = '/?f.heating=Gas&f.price=100..500',
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & {
    readonly url?: string;
    readonly seed?: FiltersSeed;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFiltersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
        provideFieldRegistryFake(),
      ],
    });
    useMarket({
      market: 'wheels',
      catalog: {
        home: {
          label: 'Home',
          attributes: [
            {
              name: 'heating',
              label: 'Heating',
              type: 'choice',
              filter: 'list',
              options: ['Gas', 'Heat pump'],
            },
          ],
        },
        bike: { label: 'Bike', attributes: [] },
      },
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet(
      'markets/wheels/search',
      answerSearch(listings, { facets: ['heating'] }),
    );
    await TestBed.inject(Router).navigateByUrl(url);
    TestBed.createComponent(ActiveFiltersWidget);
    return api;
  }

  function mountSettings(options: Partial<ActiveFiltersOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<ActiveFiltersOptions>) => void>();
    TestBed.createComponent(ActiveFiltersSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
