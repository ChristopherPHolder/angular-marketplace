import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAlertsOnDataFakes } from '@marketplace/reporting/alerts-on-data/testing';
import { TuneAThresholdPage } from '../tune-a-threshold-page/tune-a-threshold-page';

describe(TuneAThresholdPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Alert name': 'Harbour', 'New limit': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Tune it' }),
    );

    expect(
      await screen.findByText('The new limit applies from the next check.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'reporting/alerts-on-data/tune-a-threshold' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Tune it' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Alert name': 'Harbour', 'New limit': 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Tune it' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideAlertsOnDataFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(TuneAThresholdPage);
    return api;
  }
});
