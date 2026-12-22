import { convert, formatQuantity, toReadable, unitSystemOf } from './units';

describe(convert, () => {
  it.each([
    [{ value: 72, unit: 'in' }, 'ft', 6],
    [{ value: 0.3, unit: 'm' }, 'cm', 30],
    [{ value: 1, unit: 'ha' }, 'm2', 10_000],
    [{ value: 5, unit: 'lb' }, 'kg', 2.26796185],
    [{ value: 1, unit: 'gal' }, 'ml', 3785.411784],
  ] as const)('turns %o into %s', (quantity, unit, value) => {
    expect(convert(quantity, unit)).toEqual({ value, unit });
  });

  it('refuses to turn a length into a weight', () => {
    expect(() => convert({ value: 1, unit: 'm' }, 'kg')).toThrow(
      "Can't turn m into kg",
    );
  });
});

describe(toReadable, () => {
  it('picks the unit people would say', () => {
    expect(toReadable({ value: 0.45, unit: 'm' }, 'metric')).toEqual({
      value: 45,
      unit: 'cm',
    });
    expect(toReadable({ value: 1500, unit: 'g' }, 'metric')).toEqual({
      value: 1.5,
      unit: 'kg',
    });
    expect(toReadable({ value: 1.8288, unit: 'm' }, 'imperial')).toEqual({
      value: 6,
      unit: 'ft',
    });
  });

  it('keeps what is too small, or nothing at all', () => {
    expect(toReadable({ value: 0.0002, unit: 'm' }, 'metric')).toEqual({
      value: 0.2,
      unit: 'mm',
    });
    expect(toReadable({ value: 0, unit: 'km' }, 'metric')).toEqual({
      value: 0,
      unit: 'km',
    });
  });
});

describe(formatQuantity, () => {
  it('leaves out decimals that do not matter', () => {
    expect(formatQuantity({ value: 1249.7, unit: 'm2' })).toBe('1,250\u00a0m²');
    expect(formatQuantity({ value: 1.755, unit: 'm' }, 'de')).toBe(
      '1,76\u00a0m',
    );
  });
});

describe(unitSystemOf, () => {
  it('knows who measures in feet', () => {
    expect(unitSystemOf('US')).toBe('imperial');
    expect(unitSystemOf('AT')).toBe('metric');
  });
});
