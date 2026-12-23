import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideScenariosFakes } from '@marketplace/planning/scenarios/testing';
import { BuildAScenarioPage } from '../build-a-scenario-page/build-a-scenario-page';

describe(BuildAScenarioPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Scenario name': 'Harbour',
      'What changes?': 'Demand',
      'By how many percent': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Build it' }),
    );

    expect(
      await screen.findByText('The scenario is calculated.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'planning/scenarios/build-a-scenario' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Build it' }),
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
      'Scenario name': 'Harbour',
      'What changes?': 'Demand',
      'By how many percent': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Build it' }),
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
        provideScenariosFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(BuildAScenarioPage);
    return api;
  }
});
