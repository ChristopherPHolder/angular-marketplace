import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideEnergyFakes } from '@marketplace/facilities/energy/testing';
import { SetASavingGoalPage } from '../set-a-saving-goal-page/set-a-saving-goal-page';

describe(SetASavingGoalPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Site: 'Harbour',
      'Cut in percent': 5,
      'Reach it by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Set the goal' }),
    );

    expect(await screen.findByText('The goal is set.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'facilities/energy/set-a-saving-goal' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Set the goal' }),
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
      Site: 'Harbour',
      'Cut in percent': 5,
      'Reach it by': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Set the goal' }),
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
        provideEnergyFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SetASavingGoalPage);
    return api;
  }
});
