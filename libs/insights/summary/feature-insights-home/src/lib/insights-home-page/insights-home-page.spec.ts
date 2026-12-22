import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { answerMetric } from '@marketplace/core/reporting/testing';
import { provideSummaryFakes } from '@marketplace/insights/summary/testing';
import { InsightsHomePage } from '../insights-home-page/insights-home-page';

describe(InsightsHomePage, () => {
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
        provideSummaryFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    if (!isDown) answer(api);
    TestBed.createComponent(InsightsHomePage);
    return api;
  }

  function answer(api: ApiClientFake): void {
    api.onGet('reports/revenue', answerMetric('revenue', { perDay: 6 }));
    api.onGet('reports/orders', answerMetric('orders', { perDay: 9 }));
    api.onGet('reports/views', answerMetric('views', { perDay: 12 }));
    api.onGet('reports/rating', answerMetric('rating', { perDay: 15 }));
  }
});
