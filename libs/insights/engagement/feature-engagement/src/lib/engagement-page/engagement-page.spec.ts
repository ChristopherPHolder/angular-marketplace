import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { answerMetric } from '@marketplace/core/reporting/testing';
import { provideEngagementFakes } from '@marketplace/insights/engagement/testing';
import { EngagementPage } from '../engagement-page/engagement-page';

describe(EngagementPage, () => {
  it('counts what it is about', async () => {
    openPage();

    expect((await screen.findAllByText('Saved')).length).toBeGreaterThan(0);
    expect(
      await screen.findByText('30 days, compared with as many before'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('draws the number somebody presses', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: /Questions/ }),
    );

    expect(
      await screen.findByRole('heading', { level: 2, name: 'Questions' }),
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
        provideEngagementFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    if (!isDown) answer(api);
    TestBed.createComponent(EngagementPage);
    return api;
  }

  function answer(api: ApiClientFake): void {
    api.onGet('reports/favorites', answerMetric('favorites', { perDay: 6 }));
    api.onGet('reports/questions', answerMetric('questions', { perDay: 9 }));
    api.onGet('reports/shares', answerMetric('shares', { perDay: 12 }));
  }
});
