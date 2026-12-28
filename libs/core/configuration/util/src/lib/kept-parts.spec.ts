import { TestBed } from '@angular/core/testing';
import { KEPT_FOR, KeptParts } from './kept-parts';
import { mergeConfiguration } from './merge-configuration';
import { MarketStore } from './market-store';

const LISTING = { id: 'demo:1', title: 'Blue van', price: 12 };

describe(KeptParts, () => {
  const setup = (whom: string | false = '') => {
    TestBed.configureTestingModule({
      providers: [{ provide: KEPT_FOR, useValue: whom }],
    });
    return TestBed.inject(KeptParts);
  };

  it('keeps nothing where nobody says for whom: in the browser', () => {
    TestBed.configureTestingModule({});

    expect(TestBed.inject(KeptParts).as(LISTING)).toBe(false);
  });

  it('names what shows the same by the same name', () => {
    const kept = setup();

    expect(kept.as(LISTING, 'listing/details')).toBe(
      kept.as({ ...LISTING }, 'listing/details'),
    );
  });

  it('gives another name to anything that shows something else', () => {
    const kept = setup();
    const name = kept.as(LISTING, 'listing/details', false);

    const others = [
      kept.as({ ...LISTING, price: 13 }, 'listing/details', false),
      kept.as(LISTING, 'listing/offers', false),
      kept.as(LISTING, 'listing/details', true),
    ];

    expect(new Set([name, ...others]).size).toBe(4);
  });

  it('gives another name once the market says something else', () => {
    const kept = setup();
    const before = kept.as(LISTING);

    TestBed.inject(MarketStore).use(
      mergeConfiguration({ texts: { Save: 'Keep' } }),
    );

    expect(kept.as(LISTING)).not.toBe(before);
  });

  it('gives another name where the server knows more about the visit', () => {
    const name = setup('').as(LISTING);
    TestBed.resetTestingModule();

    expect(setup('solestead').as(LISTING)).not.toBe(name);
  });
});
