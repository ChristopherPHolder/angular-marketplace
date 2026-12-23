import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideRisksFakes } from '@marketplace/projects/risks/testing';
import { PlanAMitigationPage } from '../plan-a-mitigation-page/plan-a-mitigation-page';

describe(PlanAMitigationPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Risk number': 'Harbour',
      Action: 'Close to the water, if possible',
      'Who does it': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the plan' }),
    );

    expect(
      await screen.findByText('The mitigation is planned.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'projects/risks/plan-a-mitigation', about: 'demo:4' } },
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
      'Risk number': 'Harbour',
      Action: 'Close to the water, if possible',
      'Who does it': 'Harbour',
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
        provideRisksFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(PlanAMitigationPage, {
      bindings: [inputBinding('caseId', () => 'demo:4')],
    });
    return api;
  }
});
