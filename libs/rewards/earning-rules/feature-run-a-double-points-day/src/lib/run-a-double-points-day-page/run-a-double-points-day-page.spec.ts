import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideEarningRulesFakes } from '@marketplace/rewards/earning-rules/testing';
import { RunADoublePointsDayPage } from '../run-a-double-points-day-page/run-a-double-points-day-page';

describe(RunADoublePointsDayPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ 'Which day': '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the day' }),
    );

    expect(
      await screen.findByText('Members will earn double on that day.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'rewards/earning-rules/run-a-double-points-day' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the day' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ 'Which day': '2026-04-02' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Plan the day' }),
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
        provideEarningRulesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RunADoublePointsDayPage);
    return api;
  }
});
