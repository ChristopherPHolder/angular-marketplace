import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { priceListTitle } from '@marketplace/entities/price-list/model';
import {
  priceListMother,
  providePriceListRepositoryFake,
  PriceListRepositoryFake,
} from '@marketplace/entities/price-list/testing';
import { PriceListsPage } from './price-lists-page';

describe(PriceListsPage, () => {
  it('shows what there is', async () => {
    const one = priceListMother.build();
    TestBed.configureTestingModule({
      providers: [
        providePriceListRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(PriceListRepositoryFake).setPriceLists([one]);
    TestBed.createComponent(PriceListsPage);

    expect(
      (await screen.findAllByText(priceListTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
