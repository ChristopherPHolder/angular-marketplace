import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Promotion } from '@marketplace/entities/promotion/model';
import { promotionMother } from '@marketplace/entities/promotion/testing';
import { BannersOffer } from '../banners-offer/banners-offer';

describe(BannersOffer, () => {
  it.each([
    [{ kind: 'percentage', percentage: 20 }, '20% off'],
    [{ kind: 'amount', amount: { amount: 15, currency: 'EUR' } }, '€15 off'],
    [{ kind: 'free-delivery' }, 'Free delivery'],
    // It never makes up a number that isn't there.
    [{ kind: 'percentage', percentage: undefined }, ''],
  ] satisfies [Partial<Promotion>, string][])(
    'says what %o gives',
    async (changes, words) => {
      const offer = TestBed.createComponent(BannersOffer, {
        bindings: [
          inputBinding('promotion', () => promotionMother.build(changes)),
        ],
      });
      await offer.whenStable();

      expect(offer.nativeElement.textContent?.trim()).toBe(words);
    },
  );
});
