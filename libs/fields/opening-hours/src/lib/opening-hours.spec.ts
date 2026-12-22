import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { fireEvent, screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { OpeningHoursDisplay } from './opening-hours-display/opening-hours-display';
import { OpeningHoursCardLabel } from './opening-hours-card-label/opening-hours-card-label';
import { OpeningHoursFilter } from './opening-hours-filter/opening-hours-filter';
import { OpeningHoursFormInput } from './opening-hours-form-input/opening-hours-form-input';
import { OpeningHoursComparisonCell } from './opening-hours-comparison-cell/opening-hours-comparison-cell';
import { OpeningHoursTableCell } from './opening-hours-table-cell/opening-hours-table-cell';
import { OpeningHoursSettings } from './opening-hours-settings/opening-hours-settings';

const attribute: AttributeDefinition = {
  name: 'opening-hours',
  label: 'Opening hours',
  type: 'opening-hours',
};

describe('fields/opening-hours', () => {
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
        { weekday: 1, opens: '13:00', closes: '18:00' },
        { weekday: 1, opens: '09:00', closes: '12:00' },
        { weekday: 6, opens: '00:00', closes: '24:00' },
      ],
      'Opening hours Monday 9:00 AM – 12:00 PM 1:00 PM – 6:00 PM TuesdayClosedWednesdayClosedThursdayClosedFridayClosedSaturday Open all day SundayClosed',
    ],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(OpeningHoursDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [[]],
    ['Mon-Fri'],
    [[{ weekday: 8, opens: '09:00', closes: '12:00' }]],
    [[{ weekday: 1, opens: '9', closes: '12' }]],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(OpeningHoursDisplay, [
      { weekday: 1, opens: '13:00', closes: '18:00' },
      { weekday: 1, opens: '09:00', closes: '12:00' },
      { weekday: 6, opens: '00:00', closes: '24:00' },
    ]);
    await expect
      .poll(read)
      .toBe(
        'Opening hours Monday 9:00 AM – 12:00 PM 1:00 PM – 6:00 PM TuesdayClosedWednesdayClosedThursdayClosedFridayClosedSaturday Open all day SundayClosed',
      );

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      OpeningHoursCardLabel,
      [1, 2, 3, 6].map((weekday) => ({
        weekday,
        opens: '09:00',
        closes: '12:00',
      })),
      'Mon–Wed, Sat',
    ],
    [
      'table cell',
      OpeningHoursTableCell,
      [{ weekday: 7, opens: '09:00', closes: '12:00' }],
      'Sun',
    ],
    [
      'comparison cell',
      OpeningHoursComparisonCell,
      [{ weekday: 7, opens: '09:00', closes: '12:00' }],
      'Sun',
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

  it('points out the current day', async () => {
    show(OpeningHoursDisplay, [
      { weekday: 2, opens: '09:00', closes: '12:00' },
    ]);

    await expect
      .poll(() => screen.queryByRole('row', { current: 'date' })?.textContent)
      .toContain('Tuesday');
  });

  it('fills the week from what Monday looks like', async () => {
    const changed = edit(OpeningHoursFormInput);

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Monday' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Add a break' }),
    );
    expect(changed).toHaveBeenLastCalledWith([
      { weekday: 1, opens: '09:00', closes: '12:00' },
      { weekday: 1, opens: '13:00', closes: '18:00' },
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
    edit(OpeningHoursFormInput, [
      { weekday: 1, opens: '09:00', closes: '12:00' },
      { weekday: 1, opens: '13:00', closes: '18:00' },
    ]);
    const monday = await screen.findByRole('group', { name: 'Monday' });
    const [closes] = await within(monday).findAllByLabelText('Closes');
    expect(screen.queryByRole('alert')).toBeNull();

    fireEvent.input(closes, { target: { value: '14:00' } });

    await screen.findByRole('alert');
  });

  it('filters by days of the week', async () => {
    const changed = edit(OpeningHoursFilter);

    await userEvent.click(await screen.findByRole('button', { name: 'Sun' }));
    await userEvent.click(screen.getByRole('button', { name: 'Sat' }));
    expect(changed).toHaveBeenLastCalledWith(['6', '7']);

    await userEvent.click(screen.getByRole('button', { name: 'Sun' }));
    await userEvent.click(screen.getByRole('button', { name: 'Sat' }));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(OpeningHoursSettings);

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
