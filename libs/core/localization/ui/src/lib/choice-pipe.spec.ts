import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { ChoicePipe } from './choice-pipe';

const SIZES = [
  { value: 's', label: 'Small' },
  { value: 'l', label: 'Large' },
];

describe(ChoicePipe, () => {
  it('says a value in the words of the market', () => {
    const pipe = createPipe({ Large: 'Groß' });

    expect(pipe.transform('s', SIZES)).toBe('Small');
    expect(pipe.transform('l', SIZES)).toBe('Groß');
  });

  it('shows what nobody named as it is, and nothing for nothing', () => {
    const pipe = createPipe({});

    expect(pipe.transform('xl', SIZES)).toBe('xl');
    expect(pipe.transform(undefined, SIZES)).toBe('');
  });

  function createPipe(texts: Readonly<Record<string, string>>): ChoicePipe {
    TestBed.inject(MarketStore).use(mergeConfiguration({ texts }));
    return TestBed.runInInjectionContext(() => new ChoicePipe());
  }
});
