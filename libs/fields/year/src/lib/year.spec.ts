import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { useMarket } from '@marketplace/core/configuration/testing';
import { YearDisplay } from './year-display/year-display';
import { YearCardLabel } from './year-card-label/year-card-label';
import { YearFilter } from './year-filter/year-filter';
import { YearFormInput } from './year-form-input/year-form-input';
import { YearComparisonCell } from './year-comparison-cell/year-comparison-cell';
import { YearTableCell } from './year-table-cell/year-table-cell';
import { YearSettings } from './year-settings/year-settings';

const attribute: AttributeDefinition = {
  name: 'year',
  label: 'Year',
  type: 'year',
};

describe('fields/year', () => {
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
    [2019, '2019 (7 years ago)'],
    ['1984', '1984 (42 years ago)'],
    [2027, '2027 (next year)'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(YearDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([['soon'], [19], [20190], [2019.5], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(YearDisplay, 2019);
      await expect.poll(read).toBe('2019 (7 years ago)');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', YearCardLabel, 2019, '2019'],
    ['table cell', YearTableCell, 1984, '1984'],
    ['comparison cell', YearComparisonCell, 2019, '2019'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('counts years in the language of the market', async () => {
    useMarket({ language: 'de' });
    const { read, value } = show(YearDisplay, 2019);
    await expect.poll(read).toBe('2019 (vor 7 Jahren)');

    value.set(2026);

    await expect.poll(read).toBe('2026 (dieses Jahr)');
  });

  it('points out a year that is not finished, but only after leaving the field', async () => {
    const changed = edit(YearFormInput);
    const field = await screen.findByLabelText('Year');

    await userEvent.type(field, '198');
    expect(screen.queryByRole('alert')).toBeNull();
    await userEvent.tab();
    await screen.findByRole('alert');

    await userEvent.type(field, '4');
    expect(changed).toHaveBeenLastCalledWith(1984);
    await expect.poll(() => screen.queryByRole('alert')).toBeNull();
  });

  it('filters once a year is complete', async () => {
    const changed = edit(YearFilter);
    const from = await screen.findByLabelText('From');

    await userEvent.type(from, '201');
    expect(changed).not.toHaveBeenCalled();
    await userEvent.type(from, '5');
    expect(changed).toHaveBeenLastCalledWith({ min: 2015 });

    await userEvent.clear(from);
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(YearSettings);

    await userEvent.click(
      await screen.findByLabelText('Let people filter by it'),
    );
    await userEvent.click(screen.getByLabelText('Show it on cards'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      filter: 'range',
      onCard: true,
    });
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
