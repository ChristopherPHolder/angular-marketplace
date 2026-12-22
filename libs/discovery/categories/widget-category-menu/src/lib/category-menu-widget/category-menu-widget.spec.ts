import { Location } from '@angular/common';
import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  CategoriesSeed,
  provideCategoriesFakes,
} from '@marketplace/discovery/categories/testing';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { CategoryMenuOptions } from '../category-menu-options';
import { CategoryMenuSettings } from '../category-menu-settings/category-menu-settings';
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

  it('disappears when there is nothing to show', async () => {
    mountCategoryMenu({ seed: { categories: [] } });

    const words = await screen.findByText(
      'This market doesn’t sort what it has yet',
    );
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCategoryMenu({
      seed: { categories: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText(
      'This market doesn’t sort what it has yet',
    );
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCategoryMenu({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it.each(['tree', 'tiles'])('says what matters as “%s”', async (design) => {
    mountCategoryMenu({ design });

    expect((await screen.findAllByText('Bikes')).length).toBeGreaterThan(0);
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

  function mountCategoryMenu({
    seed = { categories },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: CategoriesSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideCategoriesFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(CategoryRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CategoryMenuWidget);
    return repository;
  }

  function mountSettings(options: Partial<CategoryMenuOptions>) {
    const optionsChange =
      vi.fn<(options: Partial<CategoryMenuOptions>) => void>();
    TestBed.createComponent(CategoryMenuSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
