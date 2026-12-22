import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { GradeDisplay } from './grade-display/grade-display';
import { GradeCardLabel } from './grade-card-label/grade-card-label';
import { GradeFilter } from './grade-filter/grade-filter';
import { GradeFormInput } from './grade-form-input/grade-form-input';
import { GradeComparisonCell } from './grade-comparison-cell/grade-comparison-cell';
import { GradeTableCell } from './grade-table-cell/grade-table-cell';
import { GradeSettings } from './grade-settings/grade-settings';

const attribute: AttributeDefinition = {
  name: 'grade',
  label: 'Grade',
  type: 'grade',
};

describe('fields/grade', () => {
  it.each([
    ['New', 'New1 of 5, 1 is the best', {}],
    ['B', 'B2 of 3, 1 is the best', { options: ['A', 'B', 'C'] }],
    ['Loved to bits', 'Loved to bits', {}],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(GradeDisplay, value, changes);

    await expect.poll(read).toBe(text);
  });

  it.each([[''], [null], [['New']], [{}]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(GradeDisplay, 'New');
      await expect.poll(read).toBe('New1 of 5, 1 is the best');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    ['card label', GradeCardLabel, 'Like new', 'Like new'],
    ['table cell', GradeTableCell, 'Good', 'Good'],
    ['comparison cell', GradeComparisonCell, 'Good', 'Good'],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('asks for one grade of the scale', async () => {
    const changed = edit(GradeFormInput, undefined, {
      options: ['A', 'B', 'C'],
    });

    await userEvent.click(await screen.findByRole('radio', { name: 'B' }));

    expect(changed).toHaveBeenLastCalledWith('B');
  });

  it('filters by a grade and everything better', async () => {
    const changed = edit(GradeFilter);

    await userEvent.click(
      await screen.findByRole('radio', { name: 'Very good or better' }),
    );
    expect(changed).toHaveBeenLastCalledWith(['New', 'Like new', 'Very good']);

    await userEvent.click(screen.getByRole('radio', { name: 'Any' }));
    expect(changed).toHaveBeenLastCalledWith(undefined);
  });

  it('lets the market write the list', async () => {
    const changed = edit(GradeSettings, undefined, { options: ['A'] });

    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Grades' }),
      'B{Enter}',
    );

    expect(changed).toHaveBeenLastCalledWith(
      expect.objectContaining({ options: ['A', 'B'] }),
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
