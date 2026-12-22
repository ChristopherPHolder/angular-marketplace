import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { RecordHeading } from './record-heading';

describe(RecordHeading, () => {
  it('names the one it is about, with its state and what can be done', async () => {
    mountHeading();

    const heading = await screen.findByRole('heading', { level: 1 });
    await expect.poll(() => heading.textContent).toBe('Offer for a road bike');
    expect(heading.nextElementSibling?.textContent).toBe('Open');
    expect(screen.getByRole('button', { name: 'Accept' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('leads back to all of them, in the words of the market', async () => {
    mountHeading();

    expect(
      await screen.findByRole('link', { name: 'Meine Angebote' }),
    ).toHaveProperty('pathname', '/wheels/purchase/offers');
  });

  function mountHeading() {
    TestBed.configureTestingModule({
      providers: [
        provideMarket({
          market: 'wheels',
          texts: { 'My offers': 'Meine Angebote' },
        }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(OfferHeading);
  }

  @Component({
    imports: [RecordHeading],
    template: `<core-record-heading
      heading="Offer for a road bike"
      back="purchase/offers"
      backLabel="My offers"
    >
      <span state>Open</span>
      <button>Accept</button>
    </core-record-heading>`,
  })
  class OfferHeading {}
});
