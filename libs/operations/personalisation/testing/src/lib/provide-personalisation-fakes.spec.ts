import { TestBed } from '@angular/core/testing';
import { MarketStore } from '@marketplace/core/configuration/util';
import { providePersonalisationFakes } from './provide-personalisation-fakes';

describe(providePersonalisationFakes, () => {
  it('is a market of its own', () => {
    TestBed.configureTestingModule({
      providers: [providePersonalisationFakes()],
    });

    expect(TestBed.inject(MarketStore).configuration()).toMatchObject({
      market: 'wheels',
      name: 'Wheels',
    });
  });

  it('can speak another language', () => {
    TestBed.configureTestingModule({
      providers: [providePersonalisationFakes({ language: 'de' })],
    });

    expect(TestBed.inject(MarketStore).configuration().language).toBe('de');
  });
});
