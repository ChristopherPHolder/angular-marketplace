import { TestBed } from '@angular/core/testing';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { BrowserStorage, MemoryStorage } from '@marketplace/core/storage/util';
import { MyUnits } from './my-units';

describe(MyUnits, () => {
  it.each([
    ['de-DE', 'metric'],
    ['en', 'metric'],
    ['en-US', 'imperial'],
  ])('thinks as people do in %s', (language, system) => {
    expect(useUnits(language).units.system()).toBe(system);
  });

  it.each([
    [
      { value: 82, unit: 'm²' },
      { value: 883, unit: 'ft²' },
    ],
    [
      { value: 1.5, unit: 'kg' },
      { value: 3.31, unit: 'lb' },
    ],
    [
      { value: 60, unit: 'cm' },
      { value: 23.6, unit: 'in' },
    ],
    [
      { value: 30, unit: 'in' },
      { value: 30, unit: 'in' },
    ],
    [
      { value: 71, unit: 'dB' },
      { value: 71, unit: 'dB' },
    ],
    [{ value: 4 }, { value: 4 }],
  ])('turns %j into feet and pounds', (amount, same) => {
    expect(useUnits('en-US').units.convert(amount)).toEqual(same);
  });

  it('says large and small amounts the way people do', () => {
    const { units } = useUnits('de-DE');

    expect(units.readable({ value: 1500, unit: 'g' })).toEqual({
      value: 1.5,
      unit: 'kg',
    });
    expect(units.readable({ value: 3, unit: 'spoons' })).toEqual({
      value: 3,
      unit: 'spoons',
    });
  });

  it('remembers what somebody chose', () => {
    const { units, storage } = useUnits('de-DE');

    units.use('imperial');

    expect(units.convert({ value: 10, unit: 'km' }).unit).toBe('mi');
    expect(storage.get('units:boats')).toBe('imperial');
  });

  function useUnits(language: string) {
    const storage = new MemoryStorage();
    TestBed.configureTestingModule({
      providers: [
        provideMarket({ market: 'boats', language }),
        { provide: BrowserStorage, useValue: storage },
      ],
    });
    return { units: TestBed.inject(MyUnits), storage };
  }
});
