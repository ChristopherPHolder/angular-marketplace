import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen, within } from '@testing-library/dom';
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
  beforeEach(() => {
    vi.useFakeTimers({
      now: new Date('2026-03-10T12:00:00Z'),
      toFake: ['Date'],
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    [
      [
        { weekday: 3, starts: '18:00' },
        { weekday: 1, starts: '19:00', ends: '20:30', title: 'Advanced' },
        { weekday: 1, starts: '17:30', title: 'Beginners' },
      ],
      'Monday 5:30 PM Beginners 7:00 PM – 8:30 PM AdvancedWednesday 6:00 PM',
      {},
    ],
    [
      [
        { weekday: 1, opens: '13:00', closes: '18:00' },
        { weekday: 1, opens: '09:00', closes: '12:00' },
        { weekday: 6, starts: '00:00', ends: '24:00' },
      ],
      'Schedule Monday 9:00 AM – 12:00 PM 1:00 PM – 6:00 PM TuesdayClosedWednesdayClosedThursdayClosedFridayClosedSaturday Open all day SundayClosed',
      { settings: { opening: true } },
    ],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(ScheduleDisplay, value, changes);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [[]],
    ['Mondays'],
    [[{ weekday: 0, starts: '18:00' }]],
    [[{ weekday: 1 }]],
    [[{ weekday: 1, opens: '9', closes: '12' }]],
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
      [1, 2, 3, 6].map((weekday) => ({ weekday, starts: '09:00' })),
      'Mon–Wed, Sat',
      { settings: { opening: true } },
    ],
    [
      'card label',
      ScheduleCardLabel,
      [
        { weekday: 1, starts: '18:00' },
        { weekday: 3, starts: '18:00' },
      ],
      'Mon, Wed',
      {},
    ],
    [
      'table cell',
      ScheduleTableCell,
      [
        { weekday: 1, starts: '18:00' },
        { weekday: 1, starts: '20:00' },
      ],
      'Mon',
      {},
    ],
    [
      'comparison cell',
      ScheduleComparisonCell,
      [
        { weekday: 6, starts: '18:00' },
        { weekday: 7, starts: '18:00' },
      ],
      'Sat, Sun',
      {},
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

  it('points out the current day', async () => {
    show(ScheduleDisplay, [{ weekday: 2, starts: '09:00', ends: '12:00' }], {
      settings: { opening: true },
    });

    await expect
      .poll(() => screen.queryByRole('row', { current: 'date' })?.textContent)
      .toContain('Tuesday');
  });

  it('fills the week from what Monday looks like', async () => {
    const changed = edit(ScheduleFormInput, undefined, {
      settings: { opening: true },
    });

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Monday' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add a break' }),
    );
    expect(changed).toHaveBeenLastCalledWith([
      { weekday: 1, starts: '09:00', ends: '12:00' },
      { weekday: 1, starts: '13:00', ends: '18:00' },
    ]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'The same until Friday' }),
    );

    expect(changed.mock.lastCall?.[0]).toHaveLength(10);
    await expect
      .poll(() => screen.getAllByRole('switch', { checked: true }).length)
      .toBe(5);
  });

  it('finds times that overlap', async () => {
    edit(
      ScheduleFormInput,
      [
        { weekday: 1, starts: '09:00', ends: '12:00' },
        { weekday: 1, starts: '13:00', ends: '18:00' },
      ],
      { settings: { opening: true } },
    );
    const monday = await screen.findByRole('group', { name: 'Monday' });
    const [closes] = await within(monday).findAllByLabelText('Closes');
    expect(screen.queryByRole('alert')).toBeNull();

    fireEvent.input(closes, { target: { value: '14:00' } });

    await screen.findByRole('alert');
  });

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

  it('lets the market ask for opening hours', async () => {
    const changed = edit(ScheduleSettings);

    await userEvent.click(
      await screen.findByLabelText('These are opening hours'),
    );

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      ...{ settings: { opening: true } },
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
