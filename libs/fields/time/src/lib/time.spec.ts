import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { useMarket } from '@marketplace/core/configuration/testing';
import { TimeDisplay } from './time-display/time-display';
import { TimeCardLabel } from './time-card-label/time-card-label';
import { TimeFilter } from './time-filter/time-filter';
import { TimeFormInput } from './time-form-input/time-form-input';
import { TimeComparisonCell } from './time-comparison-cell/time-comparison-cell';
import { TimeTableCell } from './time-table-cell/time-table-cell';
import { TimeSettings } from './time-settings/time-settings';

const attribute: AttributeDefinition = {
  name: 'time',
  label: 'Time',
  type: 'time',
};

describe('fields/time', () => {
  it.each([
    ['14:30', '2:30 PM'],
    ['00:05:59', '12:05 AM'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(TimeDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([['24:30'], ['9:30'], ['noon'], [930], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(TimeDisplay, '14:30');
      await expect.poll(read).toBe('2:30 PM');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', TimeCardLabel, '14:30', '2:30 PM'],
    ['table cell', TimeTableCell, '09:00', '9:00 AM'],
    ['comparison cell', TimeComparisonCell, '09:00', '9:00 AM'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('counts to 24 where people do', async () => {
    useMarket({ language: 'de' });
    const { read } = show(TimeDisplay, '14:30');

    await expect.poll(read).toBe('14:30');
  });

  it('takes a time and forgets it again', async () => {
    const changed = edit(TimeFormInput);
    const field = await screen.findByLabelText('Time');

    fireEvent.input(field, { target: { value: '14:30' } });
    expect(changed).toHaveBeenLastCalledWith('14:30');

    fireEvent.input(field, { target: { value: '' } });
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('filters by "Morning"', async () => {
    const changed = edit(TimeFilter);

    await userEvent.click(
      await screen.findByRole('radio', { name: /^Morning$/ }),
    );
    expect(changed).toHaveBeenLastCalledWith({ min: 300, max: 719 });

    await userEvent.click(screen.getByRole('radio', { name: 'Any' }));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(TimeSettings);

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
