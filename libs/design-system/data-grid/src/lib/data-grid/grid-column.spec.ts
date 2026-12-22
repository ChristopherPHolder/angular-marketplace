import { GridColumn, readCell, textOf } from './grid-column';

const column = (more: Partial<GridColumn>): GridColumn => ({
  name: 'it',
  label: 'It',
  ...more,
});

describe(readCell, () => {
  it.each([
    ['1250', 1250],
    ['1,250.50', 1250.5],
    ['1.250,50', 1250.5],
    ['12,5', 12.5],
    ['1,250', 1250],
    ['1 250', 1250],
    ['-3', -3],
  ])('reads %s as a number', (text, value) => {
    expect(readCell(text, column({ type: 'number' }))).toEqual({ value });
  });

  it('refuses what isn’t one, and takes nothing as an answer', () => {
    expect(readCell('many', column({ type: 'number' }))).toBeUndefined();
    expect(readCell(' ', column({ type: 'number' }))).toEqual({ value: null });
  });

  it('finds a choice by its label', () => {
    const state = column({
      type: 'choice',
      options: [{ value: 'live', label: 'For sale' }],
    });

    expect(readCell('for sale', state)).toEqual({ value: 'live' });
    expect(readCell('sold', state)).toBeUndefined();
    expect(textOf('live', state)).toBe('For sale');
  });
});
