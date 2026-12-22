import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { quoteMother } from '@marketplace/entities/quote/testing';
import { OfferLine } from './offer-line';

describe(OfferLine, () => {
  it.each([
    [0, 'Only today'],
    [1, 'Until tomorrow'],
    [9, 'Another 9 days'],
  ])('with %d days left says “%s”', async (days, says) => {
    mountLine(days);

    expect(await screen.findByText(says)).toBeInstanceOf(HTMLElement);
  });

  it('leads to the offer', async () => {
    mountLine();

    const link = await screen.findByRole('link', { name: 'Door to door' });

    expect(link.getAttribute('href')).toBe(
      '/wheels/services/overview/service-offer/demo:4',
    );
    expect(screen.queryByText(/days|today|tomorrow/)).toBeNull();
  });

  function mountLine(daysLeft?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'wheels', language: 'en' }),
        provideRouter([]),
      ],
    });
    const offer = quoteMother.build({ id: 'demo:4', title: 'Door to door' });
    TestBed.createComponent(OfferLine, {
      bindings: [
        inputBinding('offer', () => offer),
        inputBinding('daysLeft', () => daysLeft),
      ],
    });
  }
});
