import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { quoteTitle } from '@marketplace/entities/quote/model';
import {
  quoteMother,
  provideQuoteRepositoryFake,
  QuoteRepositoryFake,
} from '@marketplace/entities/quote/testing';
import { QuotesPage } from './quotes-page';

describe(QuotesPage, () => {
  it('shows what there is', async () => {
    const one = quoteMother.build();
    TestBed.configureTestingModule({
      providers: [
        provideQuoteRepositoryFake(),
        provideNoLayouts(),
        provideWidgetRegistryFake(),
        provideRouter([]),
      ],
    });
    TestBed.inject(QuoteRepositoryFake).setQuotes([one]);
    TestBed.createComponent(QuotesPage);

    expect(
      (await screen.findAllByText(quoteTitle(one))).length,
    ).toBeGreaterThan(0);
  });
});
