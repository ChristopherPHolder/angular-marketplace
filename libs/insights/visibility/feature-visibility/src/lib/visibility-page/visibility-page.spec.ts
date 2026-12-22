import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { answerMetric } from '@marketplace/core/reporting/testing';
import { provideVisibilityFakes } from '@marketplace/insights/visibility/testing';
import { VisibilityPage } from '../visibility-page/visibility-page';

describe(VisibilityPage, () => {
  it('counts what it is about', async () => {
    openPage();

    expect((await screen.findAllByText('Times shown')).length).toBeGreaterThan(
      0,
    );
    expect(
      await screen.findByText('30 days, compared with as many before'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('draws the number somebody presses', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: /Average place/ }),
    );

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Average place' }),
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
        provideVisibilityFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    if (!isDown) answer(api);
    TestBed.createComponent(VisibilityPage);
    return api;
  }

  function answer(api: ApiClientFake): void {
    api.onGet(
      'reports/impressions',
      answerMetric('impressions', { perDay: 6 }),
    );
    api.onGet('reports/position', answerMetric('position', { perDay: 9 }));
    api.onGet('reports/click-rate', answerMetric('click-rate', { perDay: 12 }));
    api.onGet('reports/impressions/by/place', [
      { label: 'Harbour', value: 64, before: 50 },
      { label: 'Old town', value: 31, before: 40 },
    ]);
  }
});
