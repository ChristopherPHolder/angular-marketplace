import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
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
  it.each([
    [1250, '1,250', {}],
    [0, '0', {}],
    ['12.5', '12.5', {}],
    [320, '320 pages', { unit: 'pages' }],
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
    ['card label', NumberCardLabel, 3, 'Number 3'],
    ['table cell', NumberTableCell, 1250.5, '1,250.5'],
    ['comparison cell', NumberComparisonCell, 1250.5, '1,250.5'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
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
