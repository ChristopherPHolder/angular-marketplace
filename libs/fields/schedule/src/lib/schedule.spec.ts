import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { ScheduleDisplay } from './schedule-display/schedule-display';
import { ScheduleCardLabel } from './schedule-card-label/schedule-card-label';
import { ScheduleFilter } from './schedule-filter/schedule-filter';
import { ScheduleFormInput } from './schedule-form-input/schedule-form-input';
import { ScheduleComparisonCell } from './schedule-comparison-cell/schedule-comparison-cell';
import { ScheduleTableCell } from './schedule-table-cell/schedule-table-cell';
import { ScheduleSettings } from './schedule-settings/schedule-settings';

const attribute: AttributeDefinition = {
  name: 'schedule',
  label: 'Schedule',
  type: 'schedule',
};

describe('fields/schedule', () => {
  it.each([
    [
      [
        { weekday: 3, starts: '18:00' },
        { weekday: 1, starts: '19:00', ends: '20:30', title: 'Advanced' },
        { weekday: 1, starts: '17:30', title: 'Beginners' },
      ],
      'Monday 5:30 PM Beginners 7:00 PM – 8:30 PM AdvancedWednesday 6:00 PM',
    ],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(ScheduleDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [[]],
    ['Mondays'],
    [[{ weekday: 0, starts: '18:00' }]],
    [[{ weekday: 1 }]],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(ScheduleDisplay, [
      { weekday: 3, starts: '18:00' },
      { weekday: 1, starts: '19:00', ends: '20:30', title: 'Advanced' },
      { weekday: 1, starts: '17:30', title: 'Beginners' },
    ]);
    await expect
      .poll(read)
      .toBe(
        'Monday 5:30 PM Beginners 7:00 PM – 8:30 PM AdvancedWednesday 6:00 PM',
      );

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      ScheduleCardLabel,
      [
        { weekday: 1, starts: '18:00' },
        { weekday: 3, starts: '18:00' },
      ],
      'Mon, Wed',
    ],
    [
      'table cell',
      ScheduleTableCell,
      [
        { weekday: 1, starts: '18:00' },
        { weekday: 1, starts: '20:00' },
      ],
      'Mon',
    ],
    [
      'comparison cell',
      ScheduleComparisonCell,
      [
        { weekday: 6, starts: '18:00' },
        { weekday: 7, starts: '18:00' },
      ],
      'Sat, Sun',
    ],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('adds the next time at the same hour a day later', async () => {
    const changed = edit(ScheduleFormInput, [
      { weekday: 7, starts: '10:00', title: 'Yoga' },
    ]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add a time' }),
    );

    expect(changed).toHaveBeenLastCalledWith([
      { weekday: 7, starts: '10:00', title: 'Yoga' },
      { weekday: 1, starts: '10:00', title: 'Yoga' },
    ]);
  });

  it('changes and removes a time', async () => {
    const changed = edit(ScheduleFormInput, [{ weekday: 1, starts: '10:00' }]);
    await screen.findByRole('option', { name: 'Friday' });

    await userEvent.selectOptions(screen.getByLabelText('Day'), '5');
    await userEvent.type(screen.getByLabelText('What it is'), 'Yoga');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith([
      { weekday: 5, starts: '10:00', title: 'Yoga' },
    ]);

    await userEvent.click(screen.getByRole('button', { name: 'Remove' }));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('filters by days of the week', async () => {
    const changed = edit(ScheduleFilter);

    await userEvent.click(await screen.findByRole('button', { name: 'Sun' }));
    await userEvent.click(screen.getByRole('button', { name: 'Sat' }));
    expect(changed).toHaveBeenLastCalledWith(['6', '7']);

    await userEvent.click(screen.getByRole('button', { name: 'Sun' }));
    await userEvent.click(screen.getByRole('button', { name: 'Sat' }));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(ScheduleSettings);

    await userEvent.click(
      await screen.findByLabelText('Let people filter by it'),
    );
    await userEvent.click(screen.getByLabelText('Show it on cards'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      filter: 'list',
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
