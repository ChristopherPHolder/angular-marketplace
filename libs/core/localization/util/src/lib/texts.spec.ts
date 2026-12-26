import { TestBed } from '@angular/core/testing';
import {
  ConfigurationLayer,
  MarketStore,
  mergeConfiguration,
} from '@marketplace/core/configuration/util';
import { Texts } from './texts';

describe(Texts, () => {
  it("uses the market's own words", () => {
    const texts = createTexts({ texts: { 'Add to bag': 'Add to cart' } });

    expect(texts.text('Add to bag')).toBe('Add to cart');
  });

  it('uses ours when the market has none', () => {
    expect(createTexts({}).text('Add to bag')).toBe('Add to bag');
  });

  it('fills in the values', () => {
    expect(createTexts({}).text('{count} left', { count: 3 })).toBe('3 left');
  });

  it('says it differently when there is only one', () => {
    const left = '{days} days and {hours} hours left';
    const texts = createTexts({
      texts: { '1 days': '1 day', '1 days and {hours} hours left': 'Hurry' },
    });

    expect(texts.text('{count} days', { count: 1 })).toBe('1 day');
    expect(texts.text('{count} days', { count: 2 })).toBe('2 days');
    expect(texts.text('{count} left', { count: 1 })).toBe('1 left');
    expect(texts.text(left, { days: 1, hours: 5 })).toBe('Hurry');
    expect(texts.text(left, { days: 5, hours: 1 })).toMatch(/^5 days/);
    expect(texts.amount(1, 'days')).toBe('1 day');
  });

  it('writes prices the way the market does', () => {
    const texts = createTexts({ language: 'de' });

    expect(texts.money({ amount: 1250, currency: 'EUR' })).toBe('1.250\u00a0€');
  });

  it('writes dates the way the market does', () => {
    const texts = createTexts({ language: 'de' });

    expect(texts.date('2026-03-09T23:30:00Z')).toBe('09.03.2026');
  });

  it('writes short days, and a range without saying anything twice', () => {
    const texts = createTexts({ language: 'de' });

    expect(texts.day('2026-11-23')).toBe('23. Nov.');
    expect(texts.days('2026-11-23', '2026-11-29')).toBe('23. – 29. Nov. 2026');
  });

  it.each([
    [1250, undefined, '1.250'],
    [1250, 'money', '1.250\u00a0€'],
    [80, '%', '80\u00a0%'],
    [3, 'months', '3 Monate'],
  ])('writes %s with the unit %s', (value, unit, written) => {
    const texts = createTexts({
      language: 'de',
      currency: 'EUR',
      texts: { months: 'Monate' },
    });

    expect(texts.amount(value, unit)).toBe(written);
  });

  function createTexts(layer: ConfigurationLayer) {
    TestBed.inject(MarketStore).use(mergeConfiguration(layer));
    return TestBed.inject(Texts);
  }
});
