import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideLeadTimesFakes } from '@marketplace/planning/lead-times/testing';
import { AdjustALeadTimePage } from '../adjust-a-lead-time-page/adjust-a-lead-time-page';

describe(AdjustALeadTimePage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Supplier concerned': 'Harbour',
      'Days from order to door': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Adjust' }),
    );

    expect(
      await screen.findByText('Planning uses the new time.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'planning/lead-times/adjust-a-lead-time' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Adjust' }),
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
      'Supplier concerned': 'Harbour',
      'Days from order to door': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Adjust' }),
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
        provideLeadTimesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AdjustALeadTimePage);
    return api;
  }
});
