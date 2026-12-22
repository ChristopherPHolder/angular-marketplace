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
import {
  answerSearch,
  createSearchResult,
} from '@marketplace/core/search/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  ResultsSeed,
  provideResultsFakes,
} from '@marketplace/search/results/testing';
import { NoResultsOptions } from '../no-results-options';
import { NoResultsSettings } from '../no-results-settings/no-results-settings';
import { NoResultsWidget } from '../no-results-widget/no-results-widget';

const listings = [
  listingMother.build({
    id: 'demo:1',
    title: 'Harbour loft',
    categoryName: 'Homes',
    sellerId: 'demo:4',
    sellerName: 'Studio Orrin',
    price: { amount: 80, currency: 'EUR' },
    endsAt: '2026-03-12T10:00:00Z',
  }),
  listingMother.build({
    id: 'demo:2',
    title: 'Blue tandem',
    categoryName: 'Bikes',
    sellerId: 'demo:5',
    sellerName: 'Harbour Supply',
    price: { amount: 420, currency: 'EUR' },
    endsAt: '2026-03-14T10:00:00Z',
  }),
  listingMother.build({
    id: 'demo:3',
    title: 'Garden room',
    categoryName: 'Homes',
    sellerId: 'demo:4',
    sellerName: 'Studio Orrin',
    price: { amount: 950, currency: 'EUR' },
    endsAt: '2026-03-14T12:00:00Z',
  }),
];

describe(NoResultsWidget, () => {
  it('isn’t there as long as something was found', async () => {
    const api = mountNoResults();
    api.onGet('markets/wheels/search', answerSearch(listings));

    await expect.poll(() => api.reads.length).toBe(1);
    expect(
      screen.queryByRole('button', { name: 'Show everything' }),
    ).toBeNull();
  });

  it('starts over', async () => {
    mountNoResults();
    await TestBed.inject(Router).navigateByUrl('/?q=unicorn');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => TestBed.inject(Router).url).toBe('/');
  });

  it('takes away one thing somebody asked for', async () => {
    mountNoResults();
    await TestBed.inject(Router).navigateByUrl('/?q=bike&f.color=Red');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Color' }),
    );

    await expect.poll(() => TestBed.inject(Router).url).toBe('/?q=bike');
  });

  it('shows what came in lately', async () => {
    mountNoResults();

    expect(await screen.findByText(/Fresh arrival/)).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says what matters', async () => {
    mountNoResults();

    expect(
      (await screen.findAllByRole('button', { name: 'Show everything' }))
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

  function mountNoResults({
    seed = {
      listings: [listingMother.build({ id: 'demo:9', title: 'Fresh arrival' })],
    },
    ...placed
  }: Partial<PlacedWidget> & { readonly seed?: ResultsSeed } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideResultsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideBrowserStorageFake(),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    api.onGet('markets/wheels/search', createSearchResult([]));
    TestBed.createComponent(NoResultsWidget);
    return api;
  }

  function mountSettings(options: Partial<NoResultsOptions>) {
    const optionsChange = vi.fn<(options: Partial<NoResultsOptions>) => void>();
    TestBed.createComponent(NoResultsSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
