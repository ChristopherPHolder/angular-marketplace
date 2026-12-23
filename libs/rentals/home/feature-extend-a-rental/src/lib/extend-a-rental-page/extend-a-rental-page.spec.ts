import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideHomeFakes } from '@marketplace/rentals/home/testing';
import { ExtendARentalPage } from '../extend-a-rental-page/extend-a-rental-page';

describe(ExtendARentalPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Rental number': 'Harbour',
      'New last day': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for more time' }),
    );

    expect(
      await screen.findByText(
        'We check whether it is free and tell you today.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'rentals/home/extend-a-rental' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for more time' }),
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
      'Rental number': 'Harbour',
      'New last day': '2026-04-02',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ask for more time' }),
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
    TestBed.createComponent(ExtendARentalPage);
    return api;
  }
});
