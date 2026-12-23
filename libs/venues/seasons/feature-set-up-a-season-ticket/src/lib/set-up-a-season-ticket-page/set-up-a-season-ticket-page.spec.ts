import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideSeasonsFakes } from '@marketplace/venues/seasons/testing';
import { SetUpASeasonTicketPage } from '../set-up-a-season-ticket-page/set-up-a-season-ticket-page';

describe(SetUpASeasonTicketPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Put it on sale' }),
    );

    expect(await screen.findByText('It is on sale.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'venues/seasons/set-up-a-season-ticket' } },
    ]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Put it on sale' }),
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
        provideSeasonsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(SetUpASeasonTicketPage);
    return api;
  }
});
