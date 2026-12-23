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
import { catalogTitle } from '@marketplace/entities/catalog/model';
import {
  catalogMother,
  provideCatalogRepositoryFake,
  CatalogRepositoryFake,
} from '@marketplace/entities/catalog/testing';
import { CatalogRecordPage } from './catalog-record-page';

describe(CatalogRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = catalogMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideCatalogRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(CatalogRepositoryFake).setCatalogs([one]);
    TestBed.createComponent(CatalogRecordPage);

    expect(
      (await screen.findAllByText(catalogTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
