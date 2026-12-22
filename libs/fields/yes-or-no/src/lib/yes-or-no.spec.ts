import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { YesOrNoDisplay } from './yes-or-no-display/yes-or-no-display';
import { YesOrNoCardLabel } from './yes-or-no-card-label/yes-or-no-card-label';
import { YesOrNoFilter } from './yes-or-no-filter/yes-or-no-filter';
import { YesOrNoFormInput } from './yes-or-no-form-input/yes-or-no-form-input';
import { YesOrNoComparisonCell } from './yes-or-no-comparison-cell/yes-or-no-comparison-cell';
import { YesOrNoTableCell } from './yes-or-no-table-cell/yes-or-no-table-cell';
import { YesOrNoSettings } from './yes-or-no-settings/yes-or-no-settings';

const attribute: AttributeDefinition = {
  name: 'yes-or-no',
  label: 'Yes or no',
  type: 'yes-or-no',
};

describe('fields/yes-or-no', () => {
  it.each([
    [true, 'Yes'],
    [false, 'No'],
    ['true', 'Yes'],
    [0, 'No'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(YesOrNoDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([['maybe'], [''], [2], [null], [[]]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(YesOrNoDisplay, true);
      await expect.poll(read).toBe('Yes');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', YesOrNoCardLabel, true, 'Yes or no', {}],
    ['card label', YesOrNoCardLabel, false, 'No balcony', { label: 'Balcony' }],
    ['comparison cell', YesOrNoComparisonCell, false, 'No', {}],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text, changes) => {
      const { read, value } = show(component, start, changes);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('names the sign in a table for people who cannot see it', async () => {
    show(YesOrNoTableCell, true);

    await screen.findByRole('img', { name: 'Yes' });
  });

  it('chooses nothing for sellers who did not answer', async () => {
    const changed = edit(YesOrNoFormInput);
    const no = await screen.findByRole<HTMLInputElement>('radio', {
      name: 'No',
    });
    expect(no.checked).toBe(false);

    await userEvent.click(no);

    expect(changed).toHaveBeenLastCalledWith(false);
  });

  it('filters by yes, by no, or not at all', async () => {
    const changed = edit(YesOrNoFilter, true);
    const yes = await screen.findByRole<HTMLInputElement>('radio', {
      name: 'Yes',
    });
    await expect.poll(() => yes.checked).toBe(true);

    await userEvent.click(screen.getByRole('radio', { name: 'No' }));
    expect(changed).toHaveBeenLastCalledWith(false);

    await userEvent.click(screen.getByRole('radio', { name: 'Any' }));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(YesOrNoSettings);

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
