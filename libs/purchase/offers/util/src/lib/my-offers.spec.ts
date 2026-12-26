import { offerMother } from '@marketplace/entities/offer/testing';
import { Offer } from '@marketplace/entities/offer/model';
import { myOffers } from './my-offers';

describe('myOffers', () => {
  const now = new Date('2026-05-10T12:00:00Z');
  const offer = (id: string, status: Offer['status'], day: number) =>
    offerMother.build({
      id,
      status,
      madeAt: `2026-05-0${day}T12:00:00Z`,
      expiresAt: `2026-05-${String(day + 5).padStart(2, '0')}T12:00:00Z`,
    });

  it('puts them where somebody can do something, and what ran out at the end', () => {
    const groups = myOffers(
      [
        offer('late', 'countered', 4),
        offer('paid', 'paid', 6),
        offer('second', 'countered', 8),
        offer('first', 'countered', 7),
        offer('yes', 'accepted', 7),
        offer('asked', 'open', 8),
      ],
      [],
      now,
    );

    expect(
      Object.entries(groups).map(([name, offers]) => [
        name,
        offers.map((one: { offer: Offer }) => one.offer.id),
      ]),
    ).toEqual([
      ['answered', ['first', 'second']],
      ['agreed', ['yes']],
      ['waiting', ['asked']],
      ['over', ['paid', 'late']],
    ]);
  });
});
