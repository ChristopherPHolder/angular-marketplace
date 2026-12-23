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
import { SplitAnAwardPage } from '../split-an-award-page/split-an-award-page';

describe(SplitAnAwardPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Event name': 'Harbour',
      'First supplier': 'Harbour',
      'Share in percent': 5,
      'Second supplier': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the split' }),
    );

    expect(
      await screen.findByText('The split is saved for sign-off.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'sourcing/awards/split-an-award' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the split' }),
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
      'First supplier': 'Harbour',
      'Share in percent': 5,
      'Second supplier': 'Harbour',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the split' }),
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
    TestBed.createComponent(SplitAnAwardPage);
    return api;
  }
});
