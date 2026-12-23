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
import { marketTitle } from '@marketplace/entities/market/model';
import {
  marketMother,
  provideMarketRepositoryFake,
  MarketRepositoryFake,
} from '@marketplace/entities/market/testing';
import { MarketRecordPage } from './market-record-page';

describe(MarketRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = marketMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideMarketRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(MarketRepositoryFake).setMarkets([one]);
    TestBed.createComponent(MarketRecordPage);

    expect(
      (await screen.findAllByText(marketTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
