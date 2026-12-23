import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
import { CategoryPerformancePage } from '../category-performance-page/category-performance-page';

describe(CategoryPerformancePage, () => {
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
        await screen.findByRole('link', { name: /Curated categories/ })
      ).getAttribute('href'),
    ).toBe('/wheels/merchandising/category-curation');
  });

  function openPage(seed: CategoryCurationSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideCategoryCurationFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(CategoryRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(CategoryPerformancePage);
    return fake;
  }
});
