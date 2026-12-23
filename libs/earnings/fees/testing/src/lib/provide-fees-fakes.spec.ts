import { TestBed } from '@angular/core/testing';
import { MarketStore } from '@marketplace/core/configuration/util';
import { provideFeesFakes } from './provide-fees-fakes';

describe(provideFeesFakes, () => {
  it('is a market of its own', () => {
    TestBed.configureTestingModule({ providers: [provideFeesFakes()] });

    expect(TestBed.inject(MarketStore).configuration()).toMatchObject({
      market: 'wheels',
      name: 'Wheels',
    });
  });

  it('can speak another language', () => {
    TestBed.configureTestingModule({
      providers: [provideFeesFakes({ language: 'de' })],
    });

    expect(TestBed.inject(MarketStore).configuration().language).toBe('de');
  });
});
