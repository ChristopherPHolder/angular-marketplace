import { TestBed } from '@angular/core/testing';
import {
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { PhrasePipe } from './phrase-pipe';

describe(PhrasePipe, () => {
  it('says it in the words of the market, with everything it mentions', () => {
    const texts = {
      'Choose “{field}”, {count} left': '„{field}“ wählen, noch {count}',
      Size: 'Größe',
    };
    TestBed.inject(MarketStore).use(mergeConfiguration({ texts }));
    const pipe = TestBed.runInInjectionContext(() => new PhrasePipe());

    expect(
      pipe.transform({
        text: 'Choose “{field}”, {count} left',
        values: { field: 'Size', count: 2 },
      }),
    ).toBe('„Größe“ wählen, noch 2');
    expect(pipe.transform({ text: 'Done' })).toBe('Done');
    expect(pipe.transform(undefined)).toBe('');
  });
});
