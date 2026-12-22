import { TestBed } from '@angular/core/testing';
import { MarketStore } from '@marketplace/core/configuration/util';
import { provideTaxesFakes } from './provide-taxes-fakes';

describe(provideTaxesFakes, () => {
  it('is a market of its own', () => {
    TestBed.configureTestingModule({ providers: [provideTaxesFakes()] });

    expect(TestBed.inject(MarketStore).configuration()).toMatchObject({
      market: 'wheels',
      name: 'Wheels',
    });
  });

  it('can speak another language', () => {
    TestBed.configureTestingModule({
      providers: [provideTaxesFakes({ language: 'de' })],
    });

    expect(TestBed.inject(MarketStore).configuration().language).toBe('de');
  });
});
