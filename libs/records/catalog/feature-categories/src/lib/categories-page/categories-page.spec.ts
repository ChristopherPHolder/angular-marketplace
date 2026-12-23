import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { categoryTitle } from '@marketplace/entities/category/model';
import {
  categoryMother,
  provideCategoryRepositoryFake,
  CategoryRepositoryFake,
} from '@marketplace/entities/category/testing';
import { CategoriesPage } from './categories-page';

describe(CategoriesPage, () => {
  it('shows what there is', async () => {
    const one = categoryMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCategoryRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(CategoryRepositoryFake).setCategories([one]);
    TestBed.createComponent(CategoriesPage);

    expect(
      (await screen.findAllByText(categoryTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
