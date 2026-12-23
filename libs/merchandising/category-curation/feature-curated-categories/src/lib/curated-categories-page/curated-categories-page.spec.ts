import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { categoryTitle } from '@marketplace/entities/category/model';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import {
  CategoryCurationSeed,
  provideCategoryCurationFakes,
} from '@marketplace/merchandising/category-curation/testing';
import { CuratedCategoriesPage } from '../curated-categories-page/curated-categories-page';

describe(CuratedCategoriesPage, () => {
  it('shows what there is', async () => {
    const categories = categoryMother.list(3, {});
    await openPage({ categories });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Curated categories',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(categoryTitle(categories[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      categories: [
        categoryMother.build({ id: 'demo:1', name: 'Lantern' }),
        categoryMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ categories: categoryMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const categories = categoryMother.list(1, {});
    await openPage({ categories }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(CategoryRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(categoryTitle(categories[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      categories: categoryMother.list(2, { status: 'visible' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Hide (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(CategoryRepositoryFake)
          .getCategories()
          .map(({ status }) => status),
      )
      .toEqual(['hidden', 'hidden']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = categoryMother.list(2);
    await openPage(
      {
        categories: [
          { ...first, status: 'visible' },
          { ...second, status: 'hidden' },
        ],
      },
      '?status=hidden',
    );

    expect(
      (await screen.findAllByText(categoryTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(categoryTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: CategoryCurationSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideCategoryCurationFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: CuratedCategoriesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CategoryRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
