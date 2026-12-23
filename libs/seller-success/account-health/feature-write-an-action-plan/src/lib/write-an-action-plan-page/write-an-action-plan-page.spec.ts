import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAccountHealthFakes } from '@marketplace/seller-success/account-health/testing';
import { WriteAnActionPlanPage } from '../write-an-action-plan-page/write-an-action-plan-page';

describe(WriteAnActionPlanPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Issue reference': 'Harbour',
      Cause: 'Close to the water, if possible',
      'What you will change': 'Close to the water, if possible',
      'By when': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit the plan' }),
    );

    expect(
      await screen.findByText('Submitted. We check progress with you.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'seller-success/account-health/write-an-action-plan' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit the plan' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({
      'Issue reference': 'Harbour',
      Cause: 'Close to the water, if possible',
      'What you will change': 'Close to the water, if possible',
      'By when': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Submit the plan' }),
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
        provideAccountHealthFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(WriteAnActionPlanPage);
    return api;
  }
});
