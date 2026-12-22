import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { fireEvent, screen } from '@testing-library/dom';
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
import { PriceHistogramOptions } from '../price-histogram-options';
import { PriceHistogramSettings } from '../price-histogram-settings/price-histogram-settings';
import { PriceHistogramWidget } from '../price-histogram-widget/price-histogram-widget';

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

describe(PriceHistogramWidget, () => {
  it('shows only what somebody can spend', async () => {
    mountPriceHistogram();

    const most = await screen.findByLabelText('Highest price');
    fireEvent.input(most, { target: { value: '500' } });
    fireEvent.change(most);

    await expect.poll(() => TestBed.inject(Router).url).toBe('/?f.price=..500');
  });

  it('starts with the cheapest and the most expensive', async () => {
    mountPriceHistogram();

    const [cheapest] = await screen.findAllByLabelText('Lowest price');
    expect((cheapest as HTMLInputElement).value).toBe('80');
    expect(
      (screen.getAllByLabelText('Highest price')[0] as HTMLInputElement).value,
    ).toBe('950');
  });

  it('says what matters', async () => {
    mountPriceHistogram();

    expect(
      (await screen.findAllByLabelText('Highest price')).length,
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

  function mountPriceHistogram({
    seed = {},
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: FiltersSeed } = {}) {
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
    TestBed.createComponent(PriceHistogramWidget);
    return api;
  }

  function mountSettings(options: Partial<PriceHistogramOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<PriceHistogramOptions>) => void>();
    TestBed.createComponent(PriceHistogramSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
