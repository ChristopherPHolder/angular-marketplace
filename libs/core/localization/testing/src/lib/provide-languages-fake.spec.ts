import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { Languages } from '@marketplace/core/localization/data-access';
import { Texts } from '@marketplace/core/localization/util';
import { provideLanguagesFake } from './provide-languages-fake';

describe(provideLanguagesFake, () => {
  it('speaks German once somebody chose it', async () => {
    TestBed.configureTestingModule({
      providers: [provideMarket(), provideLanguagesFake({ Save: 'Speichern' })],
    });
    const languages = TestBed.inject(Languages);
    const texts = TestBed.inject(Texts);
    expect(texts.text('Save')).toBe('Save');

    await languages.use('de');

    expect(texts.text('Save')).toBe('Speichern');
  });
});
