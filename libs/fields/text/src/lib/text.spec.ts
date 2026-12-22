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
    ['Solid oak', 'Solid oak', {}],
    ['  Solid \n oak ', 'Solid oak', {}],
    [500, '500', {}],
    ['One line', 'One line', { settings: { format: 'long' } }],
    ['One\r\n\r\n\r\nTwo', 'OneTwo', { settings: { format: 'long' } }],
    ['ab 12-3456', '•••• 3456 Show', { settings: { format: 'code' } }],
    [20260412, '•••• 0412 Show', { settings: { format: 'code' } }],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(TextDisplay, value, changes);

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
      {},
    ],
    [
      'card label',
      TextCardLabel,
      'One\n\nTwo',
      'One Two',
      { settings: { format: 'long' } },
    ],
    [
      'card label',
      TextCardLabel,
      'AB12-3456',
      '•••• 3456',
      { settings: { format: 'code' } },
    ],
    ['table cell', TextTableCell, 'Solid oak', 'Solid oak', {}],
    [
      'table cell',
      TextTableCell,
      'A chair that was made by hand in a small workshop by the sea',
      'A chair that was made by hand in a small workshop…',
      { settings: { format: 'long' } },
    ],
    [
      'table cell',
      TextTableCell,
      'AB12-3456',
      '•••• 3456',
      { settings: { format: 'code' } },
    ],
    ['comparison cell', TextComparisonCell, 'Solid oak', 'Solid oak', {}],
    [
      'comparison cell',
      TextComparisonCell,
      'AB12-3456',
      '•••• 3456',
      { settings: { format: 'code' } },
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

  it('folds a very long text until somebody wants to read it', async () => {
    const { read } = show(TextDisplay, `${'word '.repeat(200)}\n\nThe end`, {
      settings: { format: 'long' },
    });
    const more = await screen.findByRole('button', { name: 'Read more' });
    expect(read()).not.toContain('The end');

    await userEvent.click(more);

    await expect.poll(read).toContain('The end');
  });

  it('keeps the paragraphs of the seller', async () => {
    const changed = edit(TextFormInput, undefined, {
      settings: { format: 'long' },
    });

    await userEvent.type(
      await screen.findByRole('textbox'),
      'One{Enter}{Enter}Two{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith('One\n\nTwo');
  });

  it('shows a whole code when somebody asks', async () => {
    const { read } = show(TextDisplay, 'AB12-3456', {
      settings: { format: 'code' },
    });

    await userEvent.click(await screen.findByRole('button', { name: 'Show' }));

    await expect.poll(read).toBe('AB12-3456 Hide');
  });

  it('cleans up a code while people type, and says what cannot be in it', async () => {
    const changed = edit(TextFormInput, undefined, {
      settings: { format: 'code' },
    });
    const field = await screen.findByRole('textbox');

    await userEvent.type(field, 'ab 12');
    expect(changed).toHaveBeenLastCalledWith('AB12');

    await userEvent.type(field, '#');
    await userEvent.tab();
    await screen.findByRole('alert');
    expect(changed).toHaveBeenLastCalledWith(undefined);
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

  it('finds the exact one, however it was typed', async () => {
    const changed = edit(TextFilter, undefined, {
      settings: { format: 'code' },
    });

    await userEvent.type(await screen.findByRole('searchbox'), 'ab 12-34');
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(['AB12-34']);

    await userEvent.clear(screen.getByRole('searchbox'));
    await userEvent.tab();
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('filters out listings without a long text', async () => {
    const changed = edit(TextFilter, undefined, {
      settings: { format: 'long' },
    });

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Only with a description' }),
    );
    expect(changed).toHaveBeenLastCalledWith(true);

    await userEvent.click(
      screen.getByRole('switch', { name: 'Only with a description' }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market write suggestions', async () => {
    const changed = edit(TextSettings, undefined, { options: ['Oak'] });

    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Suggestions' }),
      'Walnut{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({ options: ['Oak', 'Walnut'] }),
    );
  });

  it('lets the market say what kind of text it is, and filters fitting to it', async () => {
    const changed = edit(TextSettings);

    await userEvent.selectOptions(
      await screen.findByLabelText('What kind of text'),
      'long',
    );
    await expect.poll(() => screen.queryByLabelText('Suggestions')).toBeNull();
    await userEvent.click(screen.getByLabelText('Let people filter by it'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      ...{ settings: { format: 'long' } },
      filter: 'yes-no',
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
