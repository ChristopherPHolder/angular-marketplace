import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { TagsDisplay } from './tags-display/tags-display';
import { TagsCardLabel } from './tags-card-label/tags-card-label';
import { TagsFilter } from './tags-filter/tags-filter';
import { TagsFormInput } from './tags-form-input/tags-form-input';
import { TagsComparisonCell } from './tags-comparison-cell/tags-comparison-cell';
import { TagsTableCell } from './tags-table-cell/tags-table-cell';
import { TagsSettings } from './tags-settings/tags-settings';

const attribute: AttributeDefinition = {
  name: 'tags',
  label: 'Tags',
  type: 'tags',
};

describe('fields/tags', () => {
  it.each([
    [['vintage', 'handmade'], 'vintagehandmade'],
    ['#Vintage, vintage, rare', 'Vintagerare'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(TagsDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[[]], [''], [12], [[' ', '#']], [null]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(TagsDisplay, ['vintage', 'handmade']);
      await expect.poll(read).toBe('vintagehandmade');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', TagsCardLabel, ['a', 'b', 'c', 'd'], 'a, b +2'],
    ['table cell', TagsTableCell, ['a', 'b', 'c', 'd'], 'a, b, c +1'],
    ['comparison cell', TagsComparisonCell, ['vintage'], 'vintage'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('adds a tag with Enter and takes it back with Backspace', async () => {
    const changed = edit(TagsFormInput, ['vintage']);
    const field = await screen.findByRole('textbox');

    await userEvent.type(field, '#Rare{Enter}');
    expect(changed).toHaveBeenLastCalledWith(['vintage', 'Rare']);

    await userEvent.type(field, '{Backspace}');
    expect(changed).toHaveBeenLastCalledWith(['vintage']);
  });

  it('filters by tags people type', async () => {
    const changed = edit(TagsFilter);

    await userEvent.type(
      await screen.findByRole('textbox'),
      'vintage,handmade{Enter}',
    );
    expect(changed).toHaveBeenLastCalledWith(['vintage', 'handmade']);

    await userEvent.type(screen.getByRole('textbox'), '{Backspace}{Backspace}');
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market write the list', async () => {
    const changed = edit(TagsSettings, undefined, { options: ['vintage'] });

    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Suggested tags' }),
      'handmade{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({ options: ['vintage', 'handmade'] }),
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
