import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { answerMetric } from '@marketplace/core/reporting/testing';
import { provideRevenueFakes } from '@marketplace/insights/revenue/testing';
import { RevenueByListingPage } from '../revenue-by-listing-page/revenue-by-listing-page';

describe(RevenueByListingPage, () => {
  it('counts what it is about', async () => {
    openPage();

    expect((await screen.findAllByText('Revenue')).length).toBeGreaterThan(0);
    expect(
      await screen.findByText('30 days, compared with as many before'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('draws the number somebody presses', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: /Orders/ }),
    );

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Orders' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says what it is made of', async () => {
    openPage();

    expect((await screen.findAllByText('Harbour')).length).toBeGreaterThan(0);
  });

  it('can be tried again when it fails', async () => {
    const api = openPage({ isDown: true });
    const again = await screen.findByRole('button', { name: 'Try again' });

    answer(api);
    await userEvent.click(again);

    expect(
      await screen.findByText('30 days, compared with as many before'),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage({ isDown = false }: { readonly isDown?: boolean } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideRevenueFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    if (!isDown) answer(api);
    TestBed.createComponent(RevenueByListingPage);
    return api;
  }

  function answer(api: ApiClientFake): void {
    api.onGet('reports/revenue', answerMetric('revenue', { perDay: 6 }));
    api.onGet('reports/orders', answerMetric('orders', { perDay: 9 }));
    api.onGet('reports/refunds', answerMetric('refunds', { perDay: 12 }));
    api.onGet('reports/revenue/by/listing', [
      { label: 'Harbour', value: 64, before: 50 },
      { label: 'Old town', value: 31, before: 40 },
    ]);
  }
});
