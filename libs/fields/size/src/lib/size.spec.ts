import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { SizeDisplay } from './size-display/size-display';
import { SizeCardLabel } from './size-card-label/size-card-label';
import { SizeFilter } from './size-filter/size-filter';
import { SizeFormInput } from './size-form-input/size-form-input';
import { SizeComparisonCell } from './size-comparison-cell/size-comparison-cell';
import { SizeTableCell } from './size-table-cell/size-table-cell';
import { SizeSettings } from './size-settings/size-settings';

const attribute: AttributeDefinition = {
  name: 'size',
  label: 'Size',
  type: 'size',
};

describe('fields/size', () => {
  it.each([
    ['M', 'M', {}],
    [42, 'EU 42', { unit: 'EU' }],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(SizeDisplay, value, changes);

    await expect.poll(read).toBe(text);
  });

  it.each([[''], [null], [['M']], [{ size: 'M' }]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(SizeDisplay, 'M');
      await expect.poll(read).toBe('M');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', SizeCardLabel, 'M', 'Size M', {}],
    ['table cell', SizeTableCell, '42', '42', { unit: 'EU' }],
    ['comparison cell', SizeComparisonCell, '42', 'EU 42', { unit: 'EU' }],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text, changes) => {
      const { read, value } = show(component, start, changes);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('chooses one of the sizes of the market', async () => {
    const changed = edit(SizeFormInput, 'M', { options: ['L', 'M', 'S'] });

    await userEvent.click(await screen.findByRole('radio', { name: 'L' }));

    expect(changed).toHaveBeenLastCalledWith('L');
  });

  it('takes any size when the market has no list', async () => {
    const changed = edit(SizeFormInput);

    await userEvent.type(await screen.findByRole('textbox'), '7 1/2');

    expect(changed).toHaveBeenLastCalledWith('7 1/2');
  });

  it('lists sizes from small to large', async () => {
    const changed = edit(SizeFilter, undefined, {
      options: ['XL', 'S', '10', '9', 'M'],
    });
    await expect
      .poll(() =>
        screen.queryAllByRole('button').map((one) => one.textContent.trim()),
      )
      .toEqual(['9', '10', 'S', 'M', 'XL']);

    await userEvent.click(screen.getByRole('button', { name: 'XL' }));
    await userEvent.click(screen.getByRole('button', { name: 'S' }));

    expect(changed).toHaveBeenLastCalledWith(['S', 'XL']);
  });

  it('lets the market write the list', async () => {
    const changed = edit(SizeSettings, undefined, { options: ['S'] });

    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Sizes' }),
      'M{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({ options: ['S', 'M'] }),
    );
  });

  it('fills in a whole chart at once', async () => {
    const changed = edit(SizeSettings);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Letters' }),
    );

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      options: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
      unit: undefined,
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
