import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideNegotiatedTermsFakes } from '@marketplace/commissions/negotiated-terms/testing';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { NegotiateSellerTermsPage } from '../negotiate-seller-terms-page/negotiate-seller-terms-page';

describe(NegotiateSellerTermsPage, () => {
  it('goes through the steps, looks back and sends it', async () => {
    const api = openPage();
    await screen.findByRole('heading', { name: 'Seller' });
    await fillInForm({
      'Seller number': 'Harbour',
      'Expected yearly sales in euro': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Proposal' });
    await fillInForm({
      'Commission in percent': 5,
      'Runs for how many months': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the proposal' }),
    );

    expect(
      await screen.findByText('The proposal is with the seller.'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      { body: { kind: 'commissions/negotiated-terms/negotiate-seller-terms' } },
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
    await screen.findByRole('heading', { name: 'Seller' });
    await fillInForm({
      'Seller number': 'Harbour',
      'Expected yearly sales in euro': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Proposal' });
    await fillInForm({
      'Commission in percent': 5,
      'Runs for how many months': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Seller' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Change Seller' }))
      .toBeNull();
    expect(screen.getByRole('heading', { name: 'Seller' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await screen.findByRole('heading', { name: 'Seller' });
    await fillInForm({
      'Seller number': 'Harbour',
      'Expected yearly sales in euro': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await screen.findByRole('heading', { name: 'Proposal' });
    await fillInForm({
      'Commission in percent': 5,
      'Runs for how many months': 5,
    });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the proposal' }),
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
        provideNegotiatedTermsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(NegotiateSellerTermsPage);
    return api;
  }
});
