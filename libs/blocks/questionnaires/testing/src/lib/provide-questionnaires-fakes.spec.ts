import { TestBed } from '@angular/core/testing';
import { MarketStore } from '@marketplace/core/configuration/util';
import { provideQuestionnairesFakes } from './provide-questionnaires-fakes';

describe(provideQuestionnairesFakes, () => {
  it('is a market of its own', () => {
    TestBed.configureTestingModule({
      providers: [provideQuestionnairesFakes()],
    });

    expect(TestBed.inject(MarketStore).configuration()).toMatchObject({
      market: 'wheels',
      name: 'Wheels',
    });
  });

  it('can speak another language', () => {
    TestBed.configureTestingModule({
      providers: [provideQuestionnairesFakes({ language: 'de' })],
    });

    expect(TestBed.inject(MarketStore).configuration().language).toBe('de');
  });
});
