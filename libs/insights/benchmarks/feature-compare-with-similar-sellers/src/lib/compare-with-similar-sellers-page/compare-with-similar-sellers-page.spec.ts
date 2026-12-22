import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { answerMetric } from '@marketplace/core/reporting/testing';
import { provideBenchmarksFakes } from '@marketplace/insights/benchmarks/testing';
import { CompareWithSimilarSellersPage } from '../compare-with-similar-sellers-page/compare-with-similar-sellers-page';

describe(CompareWithSimilarSellersPage, () => {
  it('counts what it is about', async () => {
    openPage();

    expect(
      (await screen.findAllByText('Price against others')).length,
    ).toBeGreaterThan(0);
    expect(
      await screen.findByText('30 days, compared with as many before'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('draws the number somebody presses', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: /Hours to answer/ }),
    );

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Hours to answer' }),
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
        provideBenchmarksFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    if (!isDown) answer(api);
    TestBed.createComponent(CompareWithSimilarSellersPage);
    return api;
  }

  function answer(api: ApiClientFake): void {
    api.onGet(
      'reports/price-index',
      answerMetric('price-index', { perDay: 6 }),
    );
    api.onGet(
      'reports/answer-time',
      answerMetric('answer-time', { perDay: 9 }),
    );
  }
});
