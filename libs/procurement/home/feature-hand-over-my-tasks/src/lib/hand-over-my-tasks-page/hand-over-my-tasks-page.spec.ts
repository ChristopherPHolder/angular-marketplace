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
import { provideHomeFakes } from '@marketplace/procurement/home/testing';
import { HandOverMyTasksPage } from '../hand-over-my-tasks-page/hand-over-my-tasks-page';

describe(HandOverMyTasksPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Who takes over?': 'Harbour',
      From: '2026-04-02',
      Until: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Hand them over' }),
    );

    expect(
      await screen.findByText('Your open tasks have moved.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        body: { kind: 'procurement/home/hand-over-my-tasks', about: 'demo:4' },
      },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Hand them over' }),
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
      'Who takes over?': 'Harbour',
      From: '2026-04-02',
      Until: '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Hand them over' }),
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
        provideHomeFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(HandOverMyTasksPage, {
      bindings: [inputBinding('orderId', () => 'demo:4')],
    });
    return api;
  }
});
