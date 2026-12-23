import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideScorecardsFakes } from '@marketplace/sourcing/scorecards/testing';
import { PlanAnImprovementPage } from '../plan-an-improvement-page/plan-an-improvement-page';

describe(PlanAnImprovementPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Supplier: 'Harbour',
      Problem: 'Close to the water, if possible',
      Action: 'Close to the water, if possible',
      'Done by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Agree the plan' }),
    );

    expect(
      await screen.findByText('The plan is shared with the supplier.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/scorecards/plan-an-improvement' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Agree the plan' }),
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
      Supplier: 'Harbour',
      Problem: 'Close to the water, if possible',
      Action: 'Close to the water, if possible',
      'Done by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Agree the plan' }),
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
        provideScorecardsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(PlanAnImprovementPage);
    return api;
  }
});
