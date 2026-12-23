import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideSpacesFakes } from '@marketplace/facilities/spaces/testing';
import { BookARoomPage } from '../book-a-room-page/book-a-room-page';

describe(BookARoomPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Room name': 'Harbour',
      Day: '2026-04-02',
      From: '10:30',
      Until: '10:30',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Book it' }),
    );

    expect(await screen.findByText('The room is yours.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'facilities/spaces/book-a-room' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Book it' }),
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
      'Room name': 'Harbour',
      Day: '2026-04-02',
      From: '10:30',
      Until: '10:30',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Book it' }),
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
        provideSpacesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(BookARoomPage);
    return api;
  }
});
