import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { catalogTitle } from '@marketplace/entities/catalog/model';
import {
  catalogMother,
  provideCatalogRepositoryFake,
  CatalogRepositoryFake,
} from '@marketplace/entities/catalog/testing';
import { CatalogsPage } from './catalogs-page';

describe(CatalogsPage, () => {
  it('shows what there is', async () => {
    const one = catalogMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCatalogRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(CatalogRepositoryFake).setCatalogs([one]);
    TestBed.createComponent(CatalogsPage);

    expect(
      (await screen.findAllByText(catalogTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
