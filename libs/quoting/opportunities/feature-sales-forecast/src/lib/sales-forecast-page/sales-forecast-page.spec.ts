import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { quoteTitle } from '@marketplace/entities/quote/model';
import {
  QuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import {
  OpportunitiesSeed,
  provideOpportunitiesFakes,
} from '@marketplace/quoting/opportunities/testing';
import { SalesForecastPage } from '../sales-forecast-page/sales-forecast-page';

describe(SalesForecastPage, () => {
  it('shows the newest', async () => {
    openPage({ quotes: [quoteMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          quoteTitle(quoteMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ quotes: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(quoteTitle(quoteMother.list(5)[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (
        await screen.findByRole('link', { name: /Sales opportunities/ })
      ).getAttribute('href'),
    ).toBe('/wheels/quoting/opportunities');
  });

  function openPage(seed: OpportunitiesSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideOpportunitiesFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(QuoteRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SalesForecastPage);
    return fake;
  }
});
