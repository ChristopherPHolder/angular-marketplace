import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { Category, categoryTitle } from '@marketplace/entities/category/model';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import {
  CategoryPlansSeed,
  provideCategoryPlansFakes,
} from '@marketplace/sourcing/category-plans/testing';
import { SpendByCategoryPage } from '../spend-by-category-page/spend-by-category-page';

describe(SpendByCategoryPage, () => {
  it('shows the newest', async () => {
    openPage({ categories: [categoryMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          categoryTitle(categoryMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ categories: categoryMother.list(3, { status: 'visible' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Visible')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ categories: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(categoryTitle(categoryMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Category plans/ })
      ).getAttribute('href'),
    ).toBe('/wheels/sourcing/category-plans');
  });

  function openPage(seed: CategoryPlansSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideCategoryPlansFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CategoryRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SpendByCategoryPage);
    return fake;
  }
});
