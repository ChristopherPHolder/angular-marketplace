import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { providePremiumsFakes } from '@marketplace/insurance/premiums/testing';
import { ChargeAPremiumPage } from '../charge-a-premium-page/charge-a-premium-page';

describe(ChargeAPremiumPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Charge' });
    await fillInForm({ 'Cover number': 'Harbour', Amount: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Due' });
    await fillInForm({ 'Due on': '2026-04-02', Method: 'Card' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Charge it' }),
    );

    expect(await screen.findByText('The charge is made.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'insurance/premiums/charge-a-premium' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('goes back from the review to a step', async () => {
    openPage();
    await screen.findByRole('heading', { name: 'Charge' });
    await fillInForm({ 'Cover number': 'Harbour', Amount: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Due' });
    await fillInForm({ 'Due on': '2026-04-02', Method: 'Card' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Charge' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Charge' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Charge' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Charge' });
    await fillInForm({ 'Cover number': 'Harbour', Amount: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Due' });
    await fillInForm({ 'Due on': '2026-04-02', Method: 'Card' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Charge it' }),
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
        providePremiumsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(ChargeAPremiumPage);
    return api;
  }
});
