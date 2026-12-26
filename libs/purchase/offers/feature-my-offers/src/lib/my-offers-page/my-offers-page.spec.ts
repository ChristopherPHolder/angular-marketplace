import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Offer } from '@marketplace/entities/offer/model';
import { offerMother } from '@marketplace/entities/offer/testing';
import { provideOffersFakes } from '@marketplace/purchase/offers/testing';
import { MyOffersPage } from './my-offers-page';

describe(MyOffersPage, () => {
  it('moves an offer to what can be paid when somebody agrees', async () => {
    openPage([
      offer('chair', 'countered', 90),
      offer('lamp', 'open'),
      offer('rug', 'declined'),
    ]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Take it for €90' }),
    );

    const pay = await screen.findByRole('link', { name: 'Pay €90' });
    const row = pay.closest('li') as HTMLElement;
    expect(within(row).getByText('chair')).toBeInstanceOf(HTMLElement);
    expect(
      screen
        .getAllByRole('heading', { level: 2 })
        .map(({ textContent }) => textContent?.trim()),
    ).toEqual(['Agreed, and yours once you pay', 'With the seller', 'Over']);
  });

  it('says what to do for somebody who never made one', async () => {
    openPage([]);

    expect(
      await screen.findByText('You haven’t made an offer yet'),
    ).toBeInstanceOf(HTMLElement);
  });

  const offer = (name: string, status: Offer['status'], counter?: number) =>
    offerMother.build({
      id: `demo:${name}`,
      listingId: `demo:${name}`,
      listingName: name,
      status,
      amount: { amount: 80, currency: 'EUR' },
      counterAmount: counter ? { amount: counter, currency: 'EUR' } : undefined,
      expiresAt: new Date(Date.now() + 86_400_000).toISOString(),
    });

  function openPage(offers: readonly Offer[]) {
    TestBed.configureTestingModule({
      providers: [provideOffersFakes({ offers }), provideRouter([])],
    });
    TestBed.createComponent(MyOffersPage);
  }
});
