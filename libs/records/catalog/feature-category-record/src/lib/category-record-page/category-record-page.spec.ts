import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { of } from 'rxjs';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { categoryTitle } from '@marketplace/entities/category/model';
import {
  categoryMother,
  provideCategoryRepositoryFake,
  CategoryRepositoryFake,
} from '@marketplace/entities/category/testing';
import { CategoryRecordPage } from './category-record-page';

describe(CategoryRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = categoryMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCategoryRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(CategoryRepositoryFake).setCategories([one]);
    TestBed.createComponent(CategoryRecordPage);

    expect(
      (await screen.findAllByText(categoryTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
