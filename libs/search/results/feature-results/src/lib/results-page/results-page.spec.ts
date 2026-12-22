import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import {
  apartment,
  createApartmentValues,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import { useMarket } from '@marketplace/core/configuration/testing';
import { answerSearch } from '@marketplace/core/search/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { provideResultsFakes } from '@marketplace/search/results/testing';
import { ResultsPage } from '../results-page/results-page';

const listings = [
  listingMother.build({
    id: 'demo:1',
    title: 'Harbour loft',
    type: 'apartment',
    previousPrice: { amount: 1500, currency: 'EUR' },
    attributes: createApartmentValues({ heating: 'Gas', rooms: 2 }),
  }),
  listingMother.build({
    id: 'demo:2',
    title: 'Garden room',
    type: 'apartment',
    previousPrice: { amount: 900, currency: 'EUR' },
    attributes: createApartmentValues({ heating: 'Heat pump', rooms: 5 }),
  }),
];

describe(ResultsPage, () => {
  it('shows what was found, and how many', async () => {
    await openPage();

    expect(await screen.findByText('Harbour loft')).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('2 found')).toBeInstanceOf(HTMLElement);
  });

  it('starts with the words from the address', async () => {
    await openPage('?q=garden');

    expect(await screen.findByText('Garden room')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Harbour loft')).toBeNull();
  });

  it('narrows down by what the catalog asks', async () => {
    await openPage();
    await screen.findByText('Harbour loft');

    await userEvent.click(screen.getByRole('button', { name: 'Filters' }));
    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Heat pump' }),
    );

    await expect.poll(() => screen.queryByText('Harbour loft')).toBeNull();
    expect(await screen.findByText('Garden room')).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(Router).url).toContain('f.heating');
  });

  it('counts what most of them are, by name', async () => {
    const api = await openPage();

    expect(
      (await screen.findByRole('group', { name: 'Narrow it down' }))
        .textContent,
    ).toContain('Gas');
    expect(screen.getByRole('button', { name: 'Apartment 2' })).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.reads.at(-1)?.path).toBe('markets/wheels/search');
  });

  it('shows everything again after nothing fits', async () => {
    await openPage('?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    expect(await screen.findByText('Harbour loft')).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when it fails', async () => {
    const api = await openPage('', true);
    const again = await screen.findByRole('button', { name: 'Try again' });

    answer(api);
    await userEvent.click(again);

    expect(await screen.findByText('Harbour loft')).toBeInstanceOf(HTMLElement);
  });

  async function openPage(query = '', isDown = false) {
    TestBed.configureTestingModule({
      providers: [
        provideResultsFakes({ listings: [] }),
        provideApiClientFake(),
        provideFieldRegistryFake(),
        provideRouter(
          [{ path: 'page', component: ResultsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    useMarket({ market: 'wheels', catalog: { apartment } });
    const api = TestBed.inject(ApiClientFake);
    if (isDown) api.fail('GET', 'markets/wheels/search', 503);
    else answer(api);
    await RouterTestingHarness.create(`/page${query}`);
    return api;
  }

  function answer(api: ApiClientFake): void {
    const search = answerSearch(
      listings.map((listing) => ({
        ...listing,
        heating: listing.attributes['heating'],
      })),
      { facets: ['heating', 'type'] },
    );
    api.onGet('markets/wheels/search', search);
  }
});
