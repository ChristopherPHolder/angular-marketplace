import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { LongTextDisplay } from './long-text-display/long-text-display';
import { LongTextCardLabel } from './long-text-card-label/long-text-card-label';
import { LongTextFilter } from './long-text-filter/long-text-filter';
import { LongTextFormInput } from './long-text-form-input/long-text-form-input';
import { LongTextComparisonCell } from './long-text-comparison-cell/long-text-comparison-cell';
import { LongTextTableCell } from './long-text-table-cell/long-text-table-cell';
import { LongTextSettings } from './long-text-settings/long-text-settings';

const attribute: AttributeDefinition = {
  name: 'long-text',
  label: 'Long text',
  type: 'long-text',
};

describe('fields/long-text', () => {
  it.each([
    ['One line', 'One line'],
    ['One\r\n\r\n\r\nTwo', 'OneTwo'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(LongTextDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[''], [' \n '], [12], [null], [['One']]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(LongTextDisplay, 'One line');
      await expect.poll(read).toBe('One line');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', LongTextCardLabel, 'One\n\nTwo', 'One Two'],
    [
      'table cell',
      LongTextTableCell,
      'A chair that was made by hand in a small workshop by the sea',
      'A chair that was made by hand in a small workshop…',
    ],
    ['comparison cell', LongTextComparisonCell, 'One line', 'One line'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('folds a very long text until somebody wants to read it', async () => {
    const { read } = show(LongTextDisplay, `${'word '.repeat(200)}\n\nThe end`);
    const more = await screen.findByRole('button', { name: 'Read more' });
    expect(read()).not.toContain('The end');

    await userEvent.click(more);

    await expect.poll(read).toContain('The end');
  });

  it('keeps the paragraphs of the seller', async () => {
    const changed = edit(LongTextFormInput);

    await userEvent.type(
      await screen.findByRole('textbox'),
      'One{Enter}{Enter}Two{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith('One\n\nTwo');
  });

  it('filters out listings without one', async () => {
    const changed = edit(LongTextFilter);

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Only with a description' }),
    );
    expect(changed).toHaveBeenLastCalledWith(true);

    await userEvent.click(
      screen.getByRole('switch', { name: 'Only with a description' }),
    );
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(LongTextSettings);

    await userEvent.click(
      await screen.findByLabelText('Let people filter by it'),
    );
    await userEvent.click(screen.getByLabelText('Show it on cards'));

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      filter: 'yes-no',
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
