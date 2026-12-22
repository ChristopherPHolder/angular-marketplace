import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TextDisplay } from './text-display/text-display';
import { TextCardLabel } from './text-card-label/text-card-label';
import { TextFilter } from './text-filter/text-filter';
import { TextFormInput } from './text-form-input/text-form-input';
import { TextComparisonCell } from './text-comparison-cell/text-comparison-cell';
import { TextTableCell } from './text-table-cell/text-table-cell';
import { TextSettings } from './text-settings/text-settings';

const attribute: AttributeDefinition = {
  name: 'text',
  label: 'Text',
  type: 'text',
};

describe('fields/text', () => {
  it.each([
    ['Solid oak', 'Solid oak'],
    ['  Solid \n oak ', 'Solid oak'],
    [500, '500'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(TextDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[''], ['   '], [null], [['Oak']], [{ text: 'Oak' }], [true]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(TextDisplay, 'Solid oak');
      await expect.poll(read).toBe('Solid oak');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    [
      'card label',
      TextCardLabel,
      'Made by hand in a small workshop',
      'Made by hand in a small…',
    ],
    ['table cell', TextTableCell, 'Solid oak', 'Solid oak'],
    ['comparison cell', TextComparisonCell, 'Solid oak', 'Solid oak'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('takes several words, without the spaces around them', async () => {
    const changed = edit(TextFormInput);
    const field = await screen.findByRole<HTMLInputElement>('textbox');

    await userEvent.type(field, 'Solid oak ');

    expect(field.value).toBe('Solid oak ');
    expect(changed).toHaveBeenLastCalledWith('Solid oak');
  });

  it('suggests what the market expects', async () => {
    edit(TextFormInput, undefined, { options: ['Oak', 'Walnut'] });

    const field = await screen.findByRole<HTMLInputElement>('combobox');
    await expect
      .poll(() => Array.from(field.list?.options ?? [], ({ value }) => value))
      .toEqual(['Oak', 'Walnut']);
  });

  it('filters by some of the options', async () => {
    const changed = edit(TextFilter, undefined, {
      options: ['Oak', 'Walnut', 'Pine'],
    });

    await userEvent.click(await screen.findByLabelText('Oak'));
    await userEvent.click(screen.getByLabelText('Walnut'));
    expect(changed).toHaveBeenLastCalledWith(['Oak', 'Walnut']);

    await userEvent.click(screen.getByLabelText('Oak'));
    expect(changed).toHaveBeenLastCalledWith(['Walnut']);
  });

  it('lets people type what to filter by when the market lists nothing', async () => {
    const changed = edit(TextFilter);

    await userEvent.type(await screen.findByRole('searchbox'), ' Oak {Enter}');
    await userEvent.tab();

    expect(changed).toHaveBeenLastCalledWith(['Oak']);
  });

  it('lets the market write the list', async () => {
    const changed = edit(TextSettings, undefined, { options: ['Oak'] });

    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Suggestions' }),
      'Walnut{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({ options: ['Oak', 'Walnut'] }),
    );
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
