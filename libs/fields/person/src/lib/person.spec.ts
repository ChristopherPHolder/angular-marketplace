import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { PersonDisplay } from './person-display/person-display';
import { PersonCardLabel } from './person-card-label/person-card-label';
import { PersonFilter } from './person-filter/person-filter';
import { PersonFormInput } from './person-form-input/person-form-input';
import { PersonComparisonCell } from './person-comparison-cell/person-comparison-cell';
import { PersonTableCell } from './person-table-cell/person-table-cell';
import { PersonSettings } from './person-settings/person-settings';

const attribute: AttributeDefinition = {
  name: 'person',
  label: 'Person',
  type: 'person',
};

describe('fields/person', () => {
  it.each([
    [{ name: 'Ada Winter', role: 'Author' }, 'AW Ada Winter Author'],
    ['Ada Winter', 'AW Ada Winter'],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(PersonDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[''], [{ role: 'Author' }], [12], [null], [[]]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(PersonDisplay, {
        name: 'Ada Winter',
        role: 'Author',
      });
      await expect.poll(read).toBe('AW Ada Winter Author');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    [
      'card label',
      PersonCardLabel,
      { name: 'Ada Winter', role: 'Author' },
      'Ada Winter',
    ],
    ['table cell', PersonTableCell, 'Ada Winter', 'Ada Winter'],
    [
      'comparison cell',
      PersonComparisonCell,
      { name: 'Ada Winter', role: 'Author' },
      'Ada Winter (Author)',
    ],
  ])(
    'fits into a %s, and leaves it empty without a value',
    async (_, component, start, text) => {
      const { read, value } = show(component, start);
      await expect.poll(read).toBe(text);

      value.set({ unexpected: true });

      await expect.poll(read).toBe('');
    },
  );

  it('filters by some of the options', async () => {
    const changed = edit(PersonFilter, undefined, {
      options: ['Ada Winter', 'Ben Sommer', 'Cleo Berg'],
    });

    await userEvent.click(await screen.findByLabelText('Ada Winter'));
    await userEvent.click(screen.getByLabelText('Ben Sommer'));
    expect(changed).toHaveBeenLastCalledWith(['Ada Winter', 'Ben Sommer']);

    await userEvent.click(screen.getByLabelText('Ada Winter'));
    expect(changed).toHaveBeenLastCalledWith(['Ben Sommer']);
  });

  it('lets people type what to filter by when the market lists nothing', async () => {
    const changed = edit(PersonFilter);

    await userEvent.type(
      await screen.findByRole('searchbox'),
      ' Ada Winter {Enter}',
    );
    await userEvent.tab();

    expect(changed).toHaveBeenLastCalledWith(['Ada Winter']);
  });

  it('needs only a name', async () => {
    const changed = edit(PersonFormInput);

    await userEvent.type(await screen.findByLabelText('Name'), 'Ada Winter');
    expect(changed).toHaveBeenLastCalledWith({ name: 'Ada Winter' });

    await userEvent.type(screen.getByLabelText('What they do'), 'Author');
    expect(changed).toHaveBeenLastCalledWith({
      name: 'Ada Winter',
      role: 'Author',
    });
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(PersonSettings);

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
