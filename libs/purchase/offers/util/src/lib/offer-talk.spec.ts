import { Offer } from '@marketplace/entities/offer/model';
import { offerMother } from '@marketplace/entities/offer/testing';
import { offerTalk } from './offer-talk';

describe('offerTalk', () => {
  const talk = (status: Offer['status'], counter?: number, days = 1) =>
    offerTalk(
      offerMother.build({
        status,
        counterAmount: counter
          ? { amount: counter, currency: 'EUR' }
          : undefined,
        expiresAt: new Date(Date.now() + days * 86_400_000).toISOString(),
      }),
    )
      .slice(1)
      .map(({ by, text }) => `${by}: ${text}`);

  it('has whoever heard the last price answer it', () => {
    expect(talk('open')).toEqual([]);
    expect(talk('accepted')).toEqual(['seller: The seller said yes']);
    expect(talk('declined')).toEqual(['seller: The seller said no']);
    expect(talk('declined', 90)).toEqual([
      'seller: The seller would take {amount}',
      'you: You said no',
    ]);
    expect(talk('paid', 90)).toEqual([
      'seller: The seller would take {amount}',
      'you: You took it for {amount}',
      'you: You paid {amount}',
    ]);
  });

  it('ends when the time is up, before anybody marked it', () => {
    expect(talk('countered', 90, -1).at(-1)).toBe('nobody: Time ran out');
  });
});
