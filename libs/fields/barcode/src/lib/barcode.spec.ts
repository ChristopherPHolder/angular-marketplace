import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { stripesOf } from './barcode';
import { BarcodeDisplay } from './barcode-display/barcode-display';
import { BarcodeCardLabel } from './barcode-card-label/barcode-card-label';
import { BarcodeFilter } from './barcode-filter/barcode-filter';
import { BarcodeFormInput } from './barcode-form-input/barcode-form-input';
import { BarcodeComparisonCell } from './barcode-comparison-cell/barcode-comparison-cell';
import { BarcodeTableCell } from './barcode-table-cell/barcode-table-cell';
import { BarcodeSettings } from './barcode-settings/barcode-settings';

const attribute: AttributeDefinition = {
  name: 'barcode',
  label: 'Barcode',
  type: 'barcode',
};

describe('fields/barcode', () => {
  it.each([
    ['4006381333931', '4006381333931EAN-13'],
    [' 036000 291452 ', '036000291452UPC-A'],
    ['4006381333932', '4006381333932EAN-13There is a mistake in it'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(BarcodeDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    ['12345'],
    ['EAN 4006381333931'],
    [''],
    [null],
    [['4006381333931']],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(BarcodeDisplay, '4006381333931');
    await expect.poll(read).toBe('4006381333931EAN-13');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    ['card label', BarcodeCardLabel, '4006381333931', '4006381333931'],
    ['table cell', BarcodeTableCell, 96385074, '96385074'],
    ['comparison cell', BarcodeComparisonCell, '96385074', '96385074'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('draws the stripes a scanner expects', async () => {
    const stripes = stripesOf('4006381333931');

    expect(stripes).toHaveLength(95);
    expect(stripes).toMatch(/^1010001101/);
    expect(stripesOf('96385074')).toHaveLength(67);
    expect(stripesOf('10012345000017')).toBeUndefined();
  });

  it('finds a typing mistake by the last digit', async () => {
    const changed = edit(BarcodeFormInput);
    const field = await screen.findByRole('textbox');

    await userEvent.type(field, '4006381333932');
    await userEvent.tab();
    const problem = await screen.findByRole('alert');
    expect(problem.textContent).toContain('One of the digits is wrong');
    expect(changed).toHaveBeenLastCalledWith(undefined);

    await userEvent.type(field, '{Backspace}1');
    expect(changed).toHaveBeenLastCalledWith('4006381333931');
    await screen.findByText('EAN-13');
  });

  it('finds the exact one, however it was typed', async () => {
    const changed = edit(BarcodeFilter);

    await userEvent.type(
      await screen.findByRole('searchbox'),
      '4006381 333931',
    );
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(['4006381333931']);

    await userEvent.clear(screen.getByRole('searchbox'));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(BarcodeSettings);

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
