import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { provideGiftCardsFakes } from '@marketplace/purchase/gift-cards/testing';
import { RedeemAGiftCardPage } from '../redeem-a-gift-card-page/redeem-a-gift-card-page';

describe(RedeemAGiftCardPage, () => {
  it('sends what was filled in', async () => {
    const api = openPage();
    await fillInForm({ Code: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add the amount' }),
    );

    expect(await screen.findByText('Added to your balance.')).toBeInstanceOf(
      HTMLElement,
    );
    expect(api.writes).toMatchObject([
      { body: { kind: 'purchase/gift-cards/redeem-a-gift-card' } },
    ]);
  });

  it('asks for what is missing', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add the amount' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(api.writes).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    const api = openPage();
    api.fail('POST', 'markets/wheels/requests', 503);
    await fillInForm({ Code: 'Harbour' });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add the amount' }),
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
        provideGiftCardsFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    TestBed.createComponent(RedeemAGiftCardPage);
    return api;
  }
});
