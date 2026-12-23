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
import { quoteTitle } from '@marketplace/entities/quote/model';
import {
  quoteMother,
  provideQuoteRepositoryFake,
  QuoteRepositoryFake,
} from '@marketplace/entities/quote/testing';
import { QuoteRecordPage } from './quote-record-page';

describe(QuoteRecordPage, () => {
  it('shows the record of the address', async () => {
    const one = quoteMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideQuoteRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: one.id })) },
        },
      ],
    });
    TestBed.inject(QuoteRepositoryFake).setQuotes([one]);
    TestBed.createComponent(QuoteRecordPage);

    expect(
      (await screen.findAllByText(quoteTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
