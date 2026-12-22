import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { OfferRepositoryFake } from '@marketplace/entities/offer/testing';
import { provideOffersFakes } from '@marketplace/purchase/offers/testing';
import { MakeAnOfferPage } from '../make-an-offer-page/make-an-offer-page';

describe(MakeAnOfferPage, () => {
  it('sends what was filled in', async () => {
    openPage();
    await fillInForm({ Offer: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the offer' }),
    );

    expect(
      await screen.findByText(
        'Your offer is on its way. The seller has two days to answer.',
      ),
    ).toBeInstanceOf(HTMLElement);
    expect(TestBed.inject(OfferRepositoryFake).getOffers()).toHaveLength(1);
  });

  it('asks for what is missing', async () => {
    openPage();

    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the offer' }),
    );

    expect((await screen.findAllByText('Fill this in')).length).toBeGreaterThan(
      0,
    );
    expect(TestBed.inject(OfferRepositoryFake).getOffers()).toEqual([]);
  });

  it('keeps the answers when sending fails', async () => {
    openPage();
    TestBed.inject(OfferRepositoryFake).refuse(503);
    await fillInForm({ Offer: 5 });
    await userEvent.click(
      await screen.findByRole('button', { name: 'Send the offer' }),
    );

    expect(
      await screen.findByText(
        'That didn’t work. Your answers are still here, so try it again.',
      ),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideOffersFakes({ offers: [] }), provideRouter([])],
    });
    TestBed.createComponent(MakeAnOfferPage, {
      bindings: [inputBinding('listingId', () => 'demo:4')],
    });
  }
});
