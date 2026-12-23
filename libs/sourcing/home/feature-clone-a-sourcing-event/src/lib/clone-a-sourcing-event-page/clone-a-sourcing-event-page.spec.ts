import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideHomeFakes } from '@marketplace/sourcing/home/testing';
import { CloneASourcingEventPage } from '../clone-a-sourcing-event-page/clone-a-sourcing-event-page';

describe(CloneASourcingEventPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Event to copy': 'Harbour',
      'New title': 'Harbour',
      'New closing date': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make a copy' }),
    );

    expect(
      await screen.findByText('The copy is ready to edit.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/home/clone-a-sourcing-event' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Make a copy' }),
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
      'Event to copy': 'Harbour',
      'New title': 'Harbour',
      'New closing date': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Make a copy' }),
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
    TestBed.createComponent(CloneASourcingEventPage);
    return api;
  }
});
