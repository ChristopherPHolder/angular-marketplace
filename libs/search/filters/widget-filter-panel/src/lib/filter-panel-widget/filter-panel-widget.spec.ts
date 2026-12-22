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
import { FilterPanelOptions } from '../filter-panel-options';
import { FilterPanelSettings } from '../filter-panel-settings/filter-panel-settings';
import { FilterPanelWidget } from '../filter-panel-widget/filter-panel-widget';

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

describe(FilterPanelWidget, () => {
  it('writes what somebody chooses into the address', async () => {
    mountFilterPanel();

    await userEvent.type(await screen.findByLabelText('Highest price'), '500');

    await expect.poll(() => TestBed.inject(Router).url).toBe('/?f.price=..500');
  });

  it('asks what the catalog asks about a type', async () => {
    mountFilterPanel();
    expect(screen.queryByRole('checkbox', { name: 'Heat pump' })).toBeNull();

    await userEvent.selectOptions(await screen.findByLabelText('What'), 'home');

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Heat pump' }),
    );
    await expect
      .poll(() => TestBed.inject(Router).url)
      .toContain('f.heating=Heat%20pump');
  });

  it('waits behind a button on a phone, and says how much is chosen', async () => {
    mountFilterPanel();
    await TestBed.inject(Router).navigateByUrl('/?f.price=..500');
    const toggle = await screen.findByRole('button', {
      name: 'Filters 1',
      hidden: true,
    });
    expect(toggle.getAttribute('aria-expanded')).toBe('false');

    toggle.click();

    await expect.poll(() => toggle.getAttribute('aria-expanded')).toBe('true');
  });

  it('closes with Escape, and goes back to its button', async () => {
    mountFilterPanel();
    const toggle = await screen.findByRole('button', {
      name: 'Filters',
      hidden: true,
    });
    toggle.click();
    await expect.poll(() => toggle.getAttribute('aria-expanded')).toBe('true');

    screen.getByLabelText('What').focus();
    await userEvent.keyboard('{Escape}');

    expect(document.activeElement).toBe(toggle);
    await expect.poll(() => toggle.getAttribute('aria-expanded')).toBe('false');
  });

  it('clears everything at once', async () => {
    mountFilterPanel();
    await TestBed.inject(Router).navigateByUrl('/?q=loft&f.price=..500');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Clear all' }),
    );

    await expect.poll(() => TestBed.inject(Router).url).toBe('/?q=loft');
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

  function mountFilterPanel({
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
    TestBed.createComponent(FilterPanelWidget);
    return api;
  }

  function mountSettings(options: Partial<FilterPanelOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<FilterPanelOptions>) => void>();
    TestBed.createComponent(FilterPanelSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
