import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideOpportunitiesFakes } from '@marketplace/quoting/opportunities/testing';
import { PlanNextStepsPage } from '../plan-next-steps-page/plan-next-steps-page';

describe(PlanNextStepsPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Company: 'Harbour',
      'Next step': 'Call',
      On: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the plan' }),
    );

    expect(
      await screen.findByText('Saved. You get a reminder.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'quoting/opportunities/plan-next-steps' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the plan' }),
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
      Company: 'Harbour',
      'Next step': 'Call',
      On: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the plan' }),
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
        provideOpportunitiesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(PlanNextStepsPage);
    return api;
  }
});
