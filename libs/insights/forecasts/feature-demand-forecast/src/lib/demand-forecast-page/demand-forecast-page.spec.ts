import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { answerMetric } from '@marketplace/core/reporting/testing';
import { provideForecastsFakes } from '@marketplace/insights/forecasts/testing';
import { DemandForecastPage } from '../demand-forecast-page/demand-forecast-page';

describe(DemandForecastPage, () => {
  it('counts what it is about', async () => {
    openPage();

    expect(
      (await screen.findAllByText('Expected searches')).length,
    ).toBeGreaterThan(0);
    expect(
      await screen.findByText('30 days, compared with as many before'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('draws the number somebody presses', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: /Expected listings/ }),
    );

    expect(
      await screen.findByRole('heading', {
        level: 2,
        name: 'Expected listings',
      }),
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
        provideForecastsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    if (!isDown) answer(api);
    TestBed.createComponent(DemandForecastPage);
    return api;
  }

  function answer(api: ApiClientFake): void {
    api.onGet('reports/demand', answerMetric('demand', { perDay: 6 }));
    api.onGet('reports/supply', answerMetric('supply', { perDay: 9 }));
  }
});
