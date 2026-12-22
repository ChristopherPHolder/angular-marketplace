import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { useMarket } from '@marketplace/core/configuration/testing';
import { DateDisplay } from './date-display/date-display';
import { DateCardLabel } from './date-card-label/date-card-label';
import { DateFilter } from './date-filter/date-filter';
import { DateFormInput } from './date-form-input/date-form-input';
import { DateComparisonCell } from './date-comparison-cell/date-comparison-cell';
import { DateTableCell } from './date-table-cell/date-table-cell';
import { DateSettings } from './date-settings/date-settings';

const attribute: AttributeDefinition = {
  name: 'date',
  label: 'Date',
  type: 'date',
};

describe('fields/date', () => {
  it.each([
    ['2026-03-09', 'March 9, 2026'],
    ['2026-03-09T23:30:00Z', 'March 9, 2026'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(DateDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([['2026-02-31'], ['09.03.2026'], [''], [1773014400000], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(DateDisplay, '2026-03-09');
      await expect.poll(read).toBe('March 9, 2026');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', DateCardLabel, '2026-03-09', 'Mar 9, 2026'],
    ['table cell', DateTableCell, '2026-03-09', 'Mar 9, 2026'],
    ['comparison cell', DateComparisonCell, '2026-03-09', 'Mar 9, 2026'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('writes the day the way the market does', async () => {
    useMarket({ language: 'de' });
    const { read } = show(DateDisplay, '2026-03-09');

    await expect.poll(read).toBe('9. März 2026');
  });

  it('takes a day and forgets it again', async () => {
    const changed = edit(DateFormInput);
    const field = await screen.findByLabelText('Date');

    fireEvent.input(field, { target: { value: '2026-03-09' } });
    expect(changed).toHaveBeenLastCalledWith('2026-03-09');

    fireEvent.input(field, { target: { value: '' } });
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('filters by days, as numbers that compare', async () => {
    const changed = edit(DateFilter);

    await userEvent.type(await screen.findByLabelText('From'), '2026-03-01');
    await userEvent.type(screen.getByLabelText('To'), '2026-03-31');
    expect(changed).toHaveBeenLastCalledWith({
      min: Date.UTC(2026, 2, 1),
      max: Date.UTC(2026, 2, 31),
    });

    await userEvent.clear(screen.getByLabelText('From'));
    await userEvent.clear(screen.getByLabelText('To'));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(DateSettings);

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
