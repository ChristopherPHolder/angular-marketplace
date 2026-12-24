import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { answerSearch } from '@marketplace/core/search/testing';
import { provideBrowserStorageFake } from '@marketplace/core/storage/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { listingMother } from '@marketplace/entities/listing/testing';
import {
  ResultsSeed,
  provideResultsFakes,
} from '@marketplace/search/results/testing';
import { SortMenuWidget } from '../sort-menu-widget/sort-menu-widget';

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

describe(SortMenuWidget, () => {
  it('writes the order into the address', async () => {
    mountSortMenu();

    await userEvent.selectOptions(
      await screen.findByRole('combobox', { name: 'Order' }),
      'Cheapest first',
    );

    await expect.poll(() => TestBed.inject(Router).url).toBe('/?sort=price');
  });

  it('shows which one it is', async () => {
    mountSortMenu();
    await TestBed.inject(Router).navigateByUrl('/?sort=-price');

    const menu = await screen.findByRole<HTMLSelectElement>('combobox', {
      name: 'Order',
    });
    await expect
      .poll(() => menu.selectedOptions[0].textContent?.trim())
      .toBe('Most expensive first');
  });

  it('starts with the oldest only where a market wants that', async () => {
    mountSortMenu({ options: { oldest: true } });

    await userEvent.selectOptions(
      await screen.findByRole('combobox', { name: 'Order' }),
      'Oldest first',
    );

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe('/?sort=publishedAt');
  });

  it('lets people switch to a list, and says how many there are', async () => {
    mountSortMenu({ options: { looks: true, count: 'heading' } });

    await userEvent.click(await screen.findByRole('button', { name: 'List' }));

    await expect
      .poll(() =>
        screen
          .getByRole('button', { name: 'List' })
          .getAttribute('aria-pressed'),
      )
      .toBe('true');
    expect(
      await screen.findByRole('heading', { level: 1, name: /\d+ results/ }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says what matters', async () => {
    mountSortMenu();

    expect((await screen.findAllByText('Newest first')).length).toBeGreaterThan(
      0,
    );
  });

  function mountSortMenu({
    seed = {},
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
    api.onGet('markets/wheels/search', answerSearch(listings, { pageSize: 2 }));
    TestBed.createComponent(SortMenuWidget);
    return api;
  }
});
