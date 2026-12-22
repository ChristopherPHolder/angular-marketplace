import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { DurationDisplay } from './duration-display/duration-display';
import { DurationCardLabel } from './duration-card-label/duration-card-label';
import { DurationFilter } from './duration-filter/duration-filter';
import { DurationFormInput } from './duration-form-input/duration-form-input';
import { DurationComparisonCell } from './duration-comparison-cell/duration-comparison-cell';
import { DurationTableCell } from './duration-table-cell/duration-table-cell';
import { DurationSettings } from './duration-settings/duration-settings';

const attribute: AttributeDefinition = {
  name: 'duration',
  label: 'Duration',
  type: 'duration',
};

describe('fields/duration', () => {
  it.each([
    [90, '1 hour 30 minutes', {}],
    [45, '45 minutes', {}],
    [2880, '2 days', {}],
    [1.5, '1 hour 30 minutes', { unit: 'h' }],
    [3, '3 weeks', { unit: 'week' }],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(DurationDisplay, value, changes);

    await expect.poll(read).toBe(text);
  });

  it.each([[0], [-30], ['90'], [Infinity], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(DurationDisplay, 90);
      await expect.poll(read).toBe('1 hour 30 minutes');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', DurationCardLabel, 90, '1 hr 30 min', {}],
    ['table cell', DurationTableCell, 120, '2 hr', {}],
    ['comparison cell', DurationComparisonCell, 6, '6 mths', { unit: 'month' }],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text, changes) => {
      const { read, value } = show(component, start, changes);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('puts hours and minutes together', async () => {
    const changed = edit(DurationFormInput);

    await userEvent.type(await screen.findByLabelText('hours'), '2');
    expect(changed).toHaveBeenLastCalledWith(120);
    await userEvent.type(screen.getByLabelText('minutes'), '15');

    expect(changed).toHaveBeenLastCalledWith(135);
  });

  it('leaves 90 minutes the way somebody typed them', async () => {
    const changed = edit(DurationFormInput);
    const field = await screen.findByLabelText<HTMLInputElement>('minutes');

    await userEvent.type(field, '90');

    expect(changed).toHaveBeenLastCalledWith(90);
    expect(field.value).toBe('90');
  });

  it('counts weeks one by one', async () => {
    const changed = edit(DurationFormInput, undefined, { unit: 'week' });

    await userEvent.type(await screen.findByRole('spinbutton'), '3');

    expect(changed).toHaveBeenLastCalledWith(3);
  });

  it('filters by "Up to 1 hour"', async () => {
    const changed = edit(DurationFilter);

    await userEvent.click(
      await screen.findByRole('radio', { name: /^Up\sto\s1\shour$/ }),
    );
    expect(changed).toHaveBeenLastCalledWith({ max: 60 });

    await userEvent.click(screen.getByRole('radio', { name: 'Any' }));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market choose the unit', async () => {
    const changed = edit(DurationSettings);

    await userEvent.selectOptions(
      await screen.findByLabelText('Measured in'),
      'week',
    );

    expect(changed).toHaveBeenLastCalledWith({ ...attribute, unit: 'week' });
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
