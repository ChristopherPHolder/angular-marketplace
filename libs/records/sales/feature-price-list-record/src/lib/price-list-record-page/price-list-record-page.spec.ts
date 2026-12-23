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
import { priceListTitle } from '@marketplace/entities/price-list/model';
import {
  priceListMother,
  providePriceListRepositoryFake,
  PriceListRepositoryFake,
} from '@marketplace/entities/price-list/testing';
import { PriceListRecordPage } from './price-list-record-page';

describe(PriceListRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = priceListMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePriceListRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(PriceListRepositoryFake).setPriceLists([one]);
    TestBed.createComponent(PriceListRecordPage);

    expect(
      (await screen.findAllByText(priceListTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
