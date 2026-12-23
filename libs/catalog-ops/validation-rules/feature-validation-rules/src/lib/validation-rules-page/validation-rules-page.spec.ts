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
  ValidationRulesSeed,
  provideValidationRulesFakes,
} from '@marketplace/catalog-ops/validation-rules/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { categoryTitle } from '@marketplace/entities/category/model';
import {
  CategoryRepositoryFake,
  categoryMother,
} from '@marketplace/entities/category/testing';
import { ValidationRulesPage } from '../validation-rules-page/validation-rules-page';

describe(ValidationRulesPage, () => {
  it('shows what there is', async () => {
    const categories = categoryMother.list(3, {});
    await openPage({ categories });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Validation rules',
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
    seed: ValidationRulesSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideValidationRulesFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: ValidationRulesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(CategoryRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
