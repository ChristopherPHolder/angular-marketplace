import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { provideCategoriesFakes } from '@marketplace/discovery/categories/testing';
import { categoryMother } from '@marketplace/entities/category/testing';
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

  function mountBreadcrumbs(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { categoryId: 'demo:1' }, ...placed }),
        provideCategoriesFakes({ categories: [category] }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(BreadcrumbsWidget);
  }
});
