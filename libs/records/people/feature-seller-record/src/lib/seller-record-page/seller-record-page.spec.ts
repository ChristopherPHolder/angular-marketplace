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
import { sellerTitle } from '@marketplace/entities/seller/model';
import {
  sellerMother,
  provideSellerRepositoryFake,
  SellerRepositoryFake,
} from '@marketplace/entities/seller/testing';
import { SellerRecordPage } from './seller-record-page';

describe(SellerRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = sellerMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideSellerRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(SellerRepositoryFake).setSellers([one]);
    TestBed.createComponent(SellerRecordPage);

    expect(
      (await screen.findAllByText(sellerTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
