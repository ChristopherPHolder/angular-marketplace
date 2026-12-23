import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideHomeFakes } from '@marketplace/cross-border/home/testing';
import { PauseADestinationPage } from '../pause-a-destination-page/pause-a-destination-page';

describe(PauseADestinationPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      Country: 'Harbour',
      From: '2026-04-02',
      Reason: 'New rules',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Pause it' }),
    );

    expect(
      await screen.findByText('No new orders are taken for that country.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'cross-border/home/pause-a-destination' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Pause it' }),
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
      Country: 'Harbour',
      From: '2026-04-02',
      Reason: 'New rules',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Pause it' }),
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
    TestBed.createComponent(PauseADestinationPage);
    return api;
  }
});
