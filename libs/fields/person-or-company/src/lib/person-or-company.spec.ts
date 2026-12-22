import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { PersonOrCompanyDisplay } from './person-or-company-display/person-or-company-display';
import { PersonOrCompanyCardLabel } from './person-or-company-card-label/person-or-company-card-label';
import { PersonOrCompanyFilter } from './person-or-company-filter/person-or-company-filter';
import { PersonOrCompanyFormInput } from './person-or-company-form-input/person-or-company-form-input';
import { PersonOrCompanyComparisonCell } from './person-or-company-comparison-cell/person-or-company-comparison-cell';
import { PersonOrCompanyTableCell } from './person-or-company-table-cell/person-or-company-table-cell';
import { PersonOrCompanySettings } from './person-or-company-settings/person-or-company-settings';

const attribute: AttributeDefinition = {
  name: 'person-or-company',
  label: 'Person or company',
  type: 'person-or-company',
};

describe('fields/person-or-company', () => {
  it.each([
    [{ name: 'Ada Winter', role: 'Author' }, 'AW Ada Winter Author', {}],
    ['Ada Winter', 'AW Ada Winter', {}],
    ['Nordlicht', 'Nordlicht', { settings: { who: 'company' } }],
    [
      { name: 'Nordlicht', registration: 'FN 1234 x' },
      'Nordlicht Registered as FN 1234 x',
      { settings: { who: 'company' } },
    ],
    [{ name: 'Lindgrün' }, 'Lindgrün', { settings: { who: 'brand' } }],
  ])('writes %j as %j', async (value, text, changes) => {
    const { read } = show(PersonOrCompanyDisplay, value, changes);

    await expect.poll(read).toBe(text);
  });

  it.each([
    [''],
    [{ role: 'Author' }],
    [{ registration: 'FN 1234 x' }],
    [{ logo: '/logo.svg' }],
    [12],
    [null],
    [['Nordlicht']],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(PersonOrCompanyDisplay, {
      name: 'Ada Winter',
      role: 'Author',
    });
    await expect.poll(read).toBe('AW Ada Winter Author');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      PersonOrCompanyCardLabel,
      { name: 'Ada Winter', role: 'Author' },
      'Ada Winter',
    ],
    [
      'card label',
      PersonOrCompanyCardLabel,
      { name: 'Nordlicht', logo: '/logo.svg' },
      'Nordlicht',
    ],
    ['table cell', PersonOrCompanyTableCell, 'Ada Winter', 'Ada Winter'],
    [
      'comparison cell',
      PersonOrCompanyComparisonCell,
      { name: 'Ada Winter', role: 'Author' },
      'Ada Winter (Author)',
    ],
    [
      'comparison cell',
      PersonOrCompanyComparisonCell,
      { name: 'Nordlicht' },
      'Nordlicht',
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

  it('never links to anything but a website', async () => {
    const { read } = show(
      PersonOrCompanyDisplay,
      { name: 'Nordlicht', website: 'javascript:alert(1)' },
      { settings: { who: 'company' } },
    );

    await expect.poll(read).toBe('Nordlicht');
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('shows a logo with the name for people who cannot see it', async () => {
    show(
      PersonOrCompanyDisplay,
      { name: 'Nordlicht', logo: '/logo.svg' },
      { settings: { who: 'brand' } },
    );

    await screen.findByRole('img', { name: 'Nordlicht' });
  });

  it('filters by some of the options', async () => {
    const changed = edit(PersonOrCompanyFilter, undefined, {
      options: ['Nordlicht', 'Lindgrün', 'Kettenwerk'],
    });

    await userEvent.click(await screen.findByLabelText('Nordlicht'));
    await userEvent.click(screen.getByLabelText('Lindgrün'));
    expect(changed).toHaveBeenLastCalledWith(['Nordlicht', 'Lindgrün']);

    await userEvent.click(screen.getByLabelText('Nordlicht'));
    expect(changed).toHaveBeenLastCalledWith(['Lindgrün']);
  });

  it('lets people type what to filter by when the market lists nothing', async () => {
    const changed = edit(PersonOrCompanyFilter);

    await userEvent.type(
      await screen.findByRole('searchbox'),
      ' Nordlicht {Enter}',
    );
    await userEvent.tab();

    expect(changed).toHaveBeenLastCalledWith(['Nordlicht']);
  });

  it('finds one of many names by typing, without the mouse', async () => {
    const changed = edit(PersonOrCompanyFilter, undefined, {
      options: ['Lindgrün', ...'ABCDEFGHI'].map((name) => `${name} works`),
    });

    await userEvent.type(
      await screen.findByLabelText('Find a name'),
      'lindgrun',
    );
    await expect.poll(() => screen.queryAllByRole('checkbox').length).toBe(1);
    await userEvent.keyboard('{Enter}');

    expect(changed).toHaveBeenLastCalledWith(['Lindgrün works']);
    await expect.poll(() => screen.queryAllByRole('checkbox').length).toBe(10);
  });

  it('needs only the name of a person', async () => {
    const changed = edit(PersonOrCompanyFormInput);

    await userEvent.type(await screen.findByLabelText('Name'), 'Ada Winter');
    expect(changed).toHaveBeenLastCalledWith({ name: 'Ada Winter' });

    await userEvent.type(screen.getByLabelText('What they do'), 'Author');
    expect(changed).toHaveBeenLastCalledWith({
      name: 'Ada Winter',
      role: 'Author',
    });
  });

  it('takes the website of a company the way people write it', async () => {
    const changed = edit(PersonOrCompanyFormInput, undefined, {
      settings: { who: 'company' },
    });

    await userEvent.type(await screen.findByLabelText('Name'), 'Nordlicht');
    await userEvent.type(screen.getByLabelText('Website'), 'nordlicht');
    await screen.findByText('An address looks like www.example.com');
    await userEvent.type(screen.getByLabelText('Website'), '.example');

    expect(changed).toHaveBeenLastCalledWith({
      name: 'Nordlicht',
      website: 'https://nordlicht.example/',
    });
  });

  it('writes a brand the way the market does', async () => {
    const changed = edit(PersonOrCompanyFormInput, undefined, {
      options: ['Nordlicht'],
      ...{ settings: { who: 'brand' } },
    });

    await userEvent.type(await screen.findByRole('combobox'), 'nordlicht');
    await userEvent.tab();

    expect(changed).toHaveBeenLastCalledWith({ name: 'Nordlicht' });
  });

  it('takes a pasted list of names', async () => {
    const changed = edit(PersonOrCompanySettings);

    await userEvent.click(await screen.findByRole('textbox'));
    await userEvent.paste('Nordlicht\nLindgrün');

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      options: ['Nordlicht', 'Lindgrün'],
    });
  });

  it('lets the market say who it is about', async () => {
    const changed = edit(PersonOrCompanySettings);

    await userEvent.selectOptions(
      await screen.findByLabelText('Who it is'),
      'company',
    );

    expect(changed).toHaveBeenLastCalledWith({
      ...attribute,
      ...{ settings: { who: 'company' } },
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
