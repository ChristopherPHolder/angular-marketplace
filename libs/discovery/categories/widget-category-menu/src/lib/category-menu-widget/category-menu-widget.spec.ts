import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { provideCategoriesFakes } from '@marketplace/discovery/categories/testing';
import { categoryMother } from '@marketplace/entities/category/testing';
import { CategoryMenuWidget } from '../category-menu-widget/category-menu-widget';

const categories = [
  categoryMother.build({
    id: 'demo:1',
    name: 'Bikes',
    parentId: undefined,
    listings: 48,
  }),
  categoryMother.build({
    id: 'demo:2',
    name: 'Road bikes',
    parentId: 'demo:1',
    listings: 31,
  }),
  categoryMother.build({
    id: 'demo:3',
    name: 'Parts',
    parentId: undefined,
    listings: 9,
  }),
];

describe(CategoryMenuWidget, () => {
  it('leads from a picture to its category', async () => {
    mountCategoryMenu({ design: 'tiles' });

    const link = await screen.findByRole('link', { name: /Bikes/ });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/discovery/categories/category/demo:1');
    expect(screen.queryByText('Road bikes')).toBeNull();
  });

  it('opens a category from the tree', async () => {
    mountCategoryMenu({ design: 'tree' });

    await userEvent.click(await screen.findByText('Parts'));

    await expect
      .poll(() => TestBed.inject(Location).path())
      .toBe('/wheels/discovery/categories/category/demo:3');
  });

  it.each(['tree', 'tiles'])('says what matters as “%s”', async (design) => {
    mountCategoryMenu({ design });

    expect((await screen.findAllByText('Bikes')).length).toBeGreaterThan(0);
  });

  function mountCategoryMenu(placed: Partial<PlacedWidget> = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCategoriesFakes({ categories }),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    TestBed.createComponent(CategoryMenuWidget);
  }
});
