import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { MultipleChoiceDisplay } from './multiple-choice-display/multiple-choice-display';
import { MultipleChoiceCardLabel } from './multiple-choice-card-label/multiple-choice-card-label';
import { MultipleChoiceFilter } from './multiple-choice-filter/multiple-choice-filter';
import { MultipleChoiceFormInput } from './multiple-choice-form-input/multiple-choice-form-input';
import { MultipleChoiceComparisonCell } from './multiple-choice-comparison-cell/multiple-choice-comparison-cell';
import { MultipleChoiceTableCell } from './multiple-choice-table-cell/multiple-choice-table-cell';
import { MultipleChoiceSettings } from './multiple-choice-settings/multiple-choice-settings';

const attribute: AttributeDefinition = {
  name: 'multiple-choice',
  label: 'Multiple choice',
  type: 'multiple-choice',
};

describe('fields/multiple-choice', () => {
  it.each([
    [['Lift', 'Garden'], 'Lift Garden'],
    [['Lift', 'Lift', 3], 'Lift'],
    ['Lift', 'Lift'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(MultipleChoiceDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[[]], [''], [[null]], [{ lift: true }]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(MultipleChoiceDisplay, ['Lift', 'Garden']);
      await expect.poll(read).toBe('Lift Garden');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    [
      'card label',
      MultipleChoiceCardLabel,
      ['Lift', 'Garden', 'Sauna', 'Pool'],
      'Lift, Garden +2',
    ],
    [
      'table cell',
      MultipleChoiceTableCell,
      ['Lift', 'Garden', 'Sauna', 'Pool'],
      'Lift, Garden, Sauna +1',
    ],
    ['comparison cell', MultipleChoiceComparisonCell, ['Lift'], 'Lift'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('keeps the order of the market, whatever is chosen first', async () => {
    const changed = edit(MultipleChoiceFormInput, undefined, {
      options: ['Lift', 'Garden', 'Sauna'],
    });

    await userEvent.click(await screen.findByLabelText('Sauna'));
    await userEvent.click(screen.getByLabelText('Lift'));

    expect(changed).toHaveBeenLastCalledWith(['Lift', 'Sauna']);
  });

  it('compares what is there with what could be', async () => {
    show(MultipleChoiceComparisonCell, ['Lift'], {
      options: ['Lift', 'Garden'],
    });

    await expect
      .poll(() =>
        screen
          .queryAllByRole('img')
          .map((one) => one.getAttribute('aria-label')),
      )
      .toEqual(['Yes', 'No']);
  });

  it('filters by everything that is pressed', async () => {
    const changed = edit(MultipleChoiceFilter, undefined, {
      options: ['Lift', 'Garden'],
    });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Garden' }),
    );
    expect(changed).toHaveBeenLastCalledWith(['Garden']);

    await userEvent.click(screen.getByRole('button', { name: 'Garden' }));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market write the list', async () => {
    const changed = edit(MultipleChoiceSettings, undefined, {
      options: ['Lift'],
    });

    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Choices' }),
      'Garden{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({ options: ['Lift', 'Garden'] }),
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
