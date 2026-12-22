import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { useMarket } from '@marketplace/core/configuration/testing';
import { NumberDisplay } from './number-display/number-display';
import { NumberCardLabel } from './number-card-label/number-card-label';
import { NumberFilter } from './number-filter/number-filter';
import { NumberFormInput } from './number-form-input/number-form-input';
import { NumberComparisonCell } from './number-comparison-cell/number-comparison-cell';
import { NumberTableCell } from './number-table-cell/number-table-cell';
import { NumberSettings } from './number-settings/number-settings';

const attribute: AttributeDefinition = {
  name: 'number',
  label: 'Number',
  type: 'number',
};

describe('fields/number', () => {
  beforeEach(() => {
    vi.useFakeTimers({
      now: new Date('2026-06-15T12:00:00Z'),
      toFake: ['Date'],
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    [1250, '1,250', {}],
    [0, '0', {}],
    ['12.5', '12.5', {}],
    [320, '320 pages', { unit: 'pages' }],
    [40, '40%', { settings: { format: 'percent' } }],
    ['80 %', '80%', { settings: { format: 'percent' } }],
    [-3, '-3%', { settings: { format: 'percent' } }],
    [2019, '2019 (7 years ago)', { settings: { format: 'year' } }],
    ['1984', '1984 (42 years ago)', { settings: { format: 'year' } }],
    [2027, '2027 (next year)', { settings: { format: 'year' } }],
    [1200, '1,200 pieces', { unit: 'pieces', settings: { format: 'count' } }],
    [0, 'None', { unit: 'pieces', settings: { format: 'count' } }],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(NumberDisplay, value, changes);

    await expect.poll(read).toBe(text);
  });

  it.each([['many'], ['12 or so'], [null], [NaN], [{ value: 3 }]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(NumberDisplay, 1250);
      await expect.poll(read).toBe('1,250');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', NumberCardLabel, 3, 'Number 3', {}],
    [
      'card label',
      NumberCardLabel,
      40,
      '40%',
      { settings: { format: 'percent' } },
    ],
    [
      'card label',
      NumberCardLabel,
      2019,
      '2019',
      { settings: { format: 'year' } },
    ],
    [
      'card label',
      NumberCardLabel,
      6,
      '6 ×',
      { settings: { format: 'count' } },
    ],
    ['table cell', NumberTableCell, 1250.5, '1,250.5', {}],
    [
      'table cell',
      NumberTableCell,
      1984,
      '1984',
      { settings: { format: 'year' } },
    ],
    [
      'table cell',
      NumberTableCell,
      99.94,
      '99.9%',
      { settings: { format: 'percent' } },
    ],
    ['comparison cell', NumberComparisonCell, 1250.5, '1,250.5', {}],
    [
      'comparison cell',
      NumberComparisonCell,
      0,
      'None',
      { settings: { format: 'count' } },
    ],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text, changes) => {
      const { read, value } = show(component, start, changes);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('writes and takes decimals the way the market does', async () => {
    useMarket({ language: 'de' });
    const { read } = show(NumberDisplay, 1250.5);
    await expect.poll(read).toBe('1.250,5');

    const changed = edit(NumberFormInput, 0.5);
    const field = await screen.findByRole<HTMLInputElement>('spinbutton');
    await expect.poll(() => field.value).toBe('0,5');
    await userEvent.clear(field);
    await userEvent.type(field, '1,75');

    expect(changed).toHaveBeenLastCalledWith(1.75);
  });

  it('forgets the number when the field is emptied', async () => {
    const changed = edit(NumberFormInput, 3);
    const field = await screen.findByRole<HTMLInputElement>('spinbutton');
    await expect.poll(() => field.value).toBe('3');

    await userEvent.clear(field);

    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('takes percent, not a fraction', async () => {
    const changed = edit(NumberFormInput, undefined, {
      settings: { format: 'percent' },
    });

    await userEvent.type(await screen.findByRole('spinbutton'), '12.5');

    expect(changed).toHaveBeenLastCalledWith(12.5);
    screen.getByText('%');
  });

  it('counts with the arrow keys and never goes below nothing', async () => {
    const changed = edit(NumberFormInput, 1, { settings: { format: 'count' } });
    const field = await screen.findByRole('spinbutton');

    await userEvent.type(field, '{ArrowUp}');
    expect(changed).toHaveBeenLastCalledWith(2);

    await userEvent.type(field, '{ArrowDown}{ArrowDown}{ArrowDown}');
    expect(changed).toHaveBeenLastCalledWith(0);
  });

  it('shows neither half a piece nor a year of two digits', async () => {
    const pieces = show(NumberDisplay, 2, { settings: { format: 'count' } });
    const year = show(NumberDisplay, 2019, { settings: { format: 'year' } });
    await expect.poll(pieces.read).toBe('2');

    pieces.value.set(2.5);
    year.value.set(19);

    await expect.poll(pieces.read).toBe('');
    await expect.poll(year.read).toBe('');
  });

  it('counts years in the language of the market', async () => {
    useMarket({ language: 'de' });
    const { read, value } = show(NumberDisplay, 2019, {
      settings: { format: 'year' },
    });
    await expect.poll(read).toBe('2019 (vor 7 Jahren)');

    value.set(2026);

    await expect.poll(read).toBe('2026 (dieses Jahr)');
  });

  it('points out a year that is not finished, but only after leaving the field', async () => {
    const changed = edit(NumberFormInput, undefined, {
      settings: { format: 'year' },
    });
    const field = await screen.findByLabelText('Number');

    await userEvent.type(field, '198');
    expect(screen.queryByRole('alert')).toBeNull();
    await userEvent.tab();
    await screen.findByRole('alert');

    await userEvent.type(field, '4');
    expect(changed).toHaveBeenLastCalledWith(1984);
    await expect.poll(() => screen.queryByRole('alert')).toBeNull();
  });

  it('filters from a smallest to a largest value', async () => {
    const changed = edit(NumberFilter);

    await userEvent.type(await screen.findByLabelText(/From/), '2');
    await userEvent.type(screen.getByLabelText(/To/), '4');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith({ min: 2, max: 4 });

    await userEvent.clear(screen.getByLabelText(/From/));
    await userEvent.clear(screen.getByLabelText(/To/));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('filters by the least share it has to be', async () => {
    const changed = edit(NumberFilter, undefined, {
      settings: { format: 'percent' },
    });
    const slider = await screen.findByRole('slider', { name: 'Number' });
    expect(slider.getAttribute('aria-valuetext')).toBe('Any');

    fireEvent.input(slider, { target: { value: '40' } });
    fireEvent.change(slider);
    expect(changed).toHaveBeenLastCalledWith({ min: 40 });
    await expect
      .poll(() => slider.getAttribute('aria-valuetext'))
      .toBe('At least 40%');

    fireEvent.input(slider, { target: { value: '0' } });
    fireEvent.change(slider);
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('filters by how many somebody needs', async () => {
    const changed = edit(
      NumberFilter,
      { min: 11 },
      { settings: { format: 'count' } },
    );

    await userEvent.click(await screen.findByRole('button', { name: 'More' }));
    expect(changed).toHaveBeenLastCalledWith({ min: 12 });

    await userEvent.clear(screen.getByRole('spinbutton'));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('filters by years once they are complete', async () => {
    const changed = edit(NumberFilter, undefined, {
      settings: { format: 'year' },
    });
    const from = await screen.findByLabelText('From');

    await userEvent.type(from, '201');
    expect(changed).not.toHaveBeenCalled();
    await userEvent.type(from, '5');
    expect(changed).toHaveBeenLastCalledWith({ min: 2015 });

    await userEvent.clear(from);
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market name what is counted', async () => {
    const changed = edit(NumberSettings);

    await userEvent.type(await screen.findByLabelText('Unit'), 'pages');
    await userEvent.click(screen.getByLabelText('Let people filter by it'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      unit: 'pages',
      filter: 'range',
    });
  });

  it('lets the market say what kind of number it is', async () => {
    const changed = edit(NumberSettings);

    await userEvent.selectOptions(
      await screen.findByLabelText('What kind of number'),
      'year',
    );

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      ...{ settings: { format: 'year' } },
    });
    await expect.poll(() => screen.queryByLabelText('Unit')).toBeNull();
  });

  function show(
    component: Type<unknown>,
    start: unknown,
    changes: Partial<AttributeDefinition> = {},
  ) {
    const value = signal(start);
    const { nativeElement } = TestBed.createComponent(component, {
      bindings: [
        inputBinding('attribute', () => ({ ...attribute, ...changes })),
        inputBinding('value', value),
      ],
    });
    const element = nativeElement as HTMLElement;
    return {
      value,
      read: () => element.textContent.replace(/\s+/g, ' ').trim(),
    };
  }

  /** Hands every change back in, as a form does. */
  function edit(
    component: Type<unknown>,
    start?: unknown,
    changes: Partial<AttributeDefinition> = {},
  ) {
    const value = signal(start);
    const changed = vi.fn();
    TestBed.createComponent(component, {
      bindings: [
        inputBinding('attribute', () => ({ ...attribute, ...changes })),
        inputBinding('value', value),
        outputBinding('valueChange', (next) => {
          value.set(next);
          changed(next);
        }),
      ],
    });
    return changed;
  }
});
