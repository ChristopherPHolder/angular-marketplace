import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { answerMetric } from '@marketplace/core/reporting/testing';
import { provideAdImpactFakes } from '@marketplace/insights/ad-impact/testing';
import { AdImpactPage } from '../ad-impact-page/ad-impact-page';

describe(AdImpactPage, () => {
  it('counts what it is about', async () => {
    openPage();

    expect(
      (await screen.findAllByText('Orders from ads')).length,
    ).toBeGreaterThan(0);
    expect(
      await screen.findByText('30 days, compared with as many before'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('draws the number somebody presses', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: /Spent on ads/ }),
    );

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Spent on ads' }),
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
        provideAdImpactFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    if (!isDown) answer(api);
    TestBed.createComponent(AdImpactPage);
    return api;
  }

  function answer(api: ApiClientFake): void {
    api.onGet('reports/ad-orders', answerMetric('ad-orders', { perDay: 6 }));
    api.onGet('reports/ad-spend', answerMetric('ad-spend', { perDay: 9 }));
  }
});
