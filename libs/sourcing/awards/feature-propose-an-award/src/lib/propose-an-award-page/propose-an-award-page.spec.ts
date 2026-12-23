import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideAwardsFakes } from '@marketplace/sourcing/awards/testing';
import { ProposeAnAwardPage } from '../propose-an-award-page/propose-an-award-page';

describe(ProposeAnAwardPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Event name': 'Harbour',
      'Winning supplier': 'Harbour',
      'Contract value': 5,
      Reasoning: 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send for sign-off' }),
    );

    expect(
      await screen.findByText('Sent for sign-off. Nobody is told yet.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/awards/propose-an-award' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send for sign-off' }),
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
      'Event name': 'Harbour',
      'Winning supplier': 'Harbour',
      'Contract value': 5,
      Reasoning: 'Close to the water, if possible',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send for sign-off' }),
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
        provideAwardsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ProposeAnAwardPage);
    return api;
  }
});
