import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideQuotesFakes } from '@marketplace/insurance/quotes/testing';
import { AdjustAPremiumPage } from '../adjust-a-premium-page/adjust-a-premium-page';

describe(AdjustAPremiumPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({
      'Quote number': 'Harbour',
      'New premium': 5,
      Why: 'Wrong details',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Change the price' }),
    );

    expect(await screen.findByText('The new offer is sent.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'insurance/quotes/adjust-a-premium' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change the price' }),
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
      'Quote number': 'Harbour',
      'New premium': 5,
      Why: 'Wrong details',
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Change the price' }),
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
        provideQuotesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(AdjustAPremiumPage);
    return api;
  }
});
