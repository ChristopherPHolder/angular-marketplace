import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CategoriesSeed,
  provideCategoriesFakes,
} from '@marketplace/discovery/categories/testing';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { BreadcrumbsWidget } from '../breadcrumbs-widget/breadcrumbs-widget';

const category = categoryMother.build({
  id: 'demo:1',
  name: 'Road bikes',
  parentId: 'demo:5',
  parentName: 'Bikes',
});

describe(BreadcrumbsWidget, () => {
  it('leads up from where somebody is', async () => {
    mountBreadcrumbs();

    expect(await screen.findByRole('link', { name: 'Bikes' })).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.getByText('Road bikes').getAttribute('aria-current')).toBe(
      'page',
    );
  });

  it('has a link for every step but the one somebody is at', async () => {
    mountBreadcrumbs();

    await screen.findByRole('link', { name: 'Bikes' });
    expect(
      screen.getAllByRole('link').map((link) => link.textContent?.trim()),
    ).toEqual(['All categories', 'Bikes']);
  });

  it('needs a page that is about one', async () => {
    mountBreadcrumbs({ context: {} });

    expect(
      await screen.findByText('Open a category to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBreadcrumbs({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountBreadcrumbs({
    seed = { categories: [category] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CategoriesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { categoryId: 'demo:1' }, ...placed }),
        provideCategoriesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(CategoryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BreadcrumbsWidget);
    return repository;
  }
});
