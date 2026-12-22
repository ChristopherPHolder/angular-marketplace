import { TestBed } from '@angular/core/testing';
import { MarketStore } from '@marketplace/core/configuration/util';
import { provideVoiceSearchFakes } from './provide-voice-search-fakes';

describe(provideVoiceSearchFakes, () => {
  it('is a market of its own', () => {
    TestBed.configureTestingModule({ providers: [provideVoiceSearchFakes()] });

    expect(TestBed.inject(MarketStore).configuration()).toMatchObject({
      market: 'wheels',
      name: 'Wheels',
    });
  });

  it('can speak another language', () => {
    TestBed.configureTestingModule({
      providers: [provideVoiceSearchFakes({ language: 'de' })],
    });

    expect(TestBed.inject(MarketStore).configuration().language).toBe('de');
  });
});
