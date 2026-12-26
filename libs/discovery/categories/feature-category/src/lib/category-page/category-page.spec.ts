import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideFieldRegistryFake } from '@marketplace/core/catalog/testing';
import { answerSearch } from '@marketplace/core/search/testing';
import { provideCategoriesFakes } from '@marketplace/discovery/categories/testing';
import { categoryMother } from '@marketplace/entities/category/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { CategoryPage } from './category-page';

const create = (
  id: string,
  name: string,
  listings: number,
  parentId?: string,
) =>
  categoryMother.build({
    id,
    name,
    listings,
    parentId,
    parentName: parentId && 'Bikes',
    status: 'visible',
  });
const categories = [
  create('demo:1', 'Bikes', 2),
  create('demo:2', 'Road', 1, 'demo:1'),
  create('demo:3', 'Cargo', 1, 'demo:1'),
  create('demo:4', 'Folding', 0, 'demo:1'),
];
const listings = [
  listingMother.build({ id: 'demo:1', title: 'Racer', categoryId: 'demo:2' }),
  listingMother.build({ id: 'demo:2', title: 'Hauler', categoryId: 'demo:3' }),
];

describe(CategoryPage, () => {
  it('shows what is in the category', async () => {
    await openPage('demo:2');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Road' }),
    ).toBeInstanceOf(HTMLElement);
    expect(await screen.findByText('Racer')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Hauler')).toBeNull();
  });

  it('leads to narrower categories, but not to empty ones', async () => {
    await openPage('demo:1');

    await screen.findByRole('link', { name: /Road/ });

    expect(narrower()).toEqual([
      '/wheels/discovery/categories/category/demo:2',
      '/wheels/discovery/categories/category/demo:3',
    ]);
  });

  it('shows the others beside it where there is nothing narrower', async () => {
    await openPage('demo:2');

    const own = await screen.findByRole('link', { name: /Road/ });

    expect(own.getAttribute('aria-current')).toBe('page');
    expect(narrower()).toHaveLength(2);
  });

  it('shows the listings of the next category somebody goes on to', async () => {
    const harness = await openPage('demo:2');
    await screen.findByText('Racer');

    await harness.navigateByUrl('/category/demo:3');

    expect(await screen.findByText('Hauler')).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Racer')).toBeNull();
  });

  it('says so when the category is gone', async () => {
    await openPage('demo:9');

    expect(
      await screen.findByRole('heading', { name: 'This isn’t here any more' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const narrower = () =>
    [
      ...screen
        .getByRole('navigation', { name: 'Categories' })
        .querySelectorAll('a'),
    ].map((link) => link.getAttribute('href'));

  async function openPage(id: string) {
    TestBed.configureTestingModule({
      providers: [
        provideCategoriesFakes({ categories }),
        provideApiClientFake(),
        provideFieldRegistryFake(),
        provideRouter([{ path: 'category/:id', component: CategoryPage }]),
      ],
    });
    TestBed.inject(ApiClientFake).onGet(
      'markets/wheels/search',
      answerSearch(listings),
    );
    return RouterTestingHarness.create(`/category/${id}`);
  }
});
