import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { CompanyDisplay } from './company-display/company-display';
import { CompanyCardLabel } from './company-card-label/company-card-label';
import { CompanyFilter } from './company-filter/company-filter';
import { CompanyFormInput } from './company-form-input/company-form-input';
import { CompanyComparisonCell } from './company-comparison-cell/company-comparison-cell';
import { CompanyTableCell } from './company-table-cell/company-table-cell';
import { CompanySettings } from './company-settings/company-settings';

const attribute: AttributeDefinition = {
  name: 'company',
  label: 'Company',
  type: 'company',
};

describe('fields/company', () => {
  it.each([
    ['Nordlicht', 'Nordlicht'],
    [
      { name: 'Nordlicht', registration: 'FN 1234 x' },
      'Nordlicht Registered as FN 1234 x',
    ],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(CompanyDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([[''], [{ registration: 'FN 1234 x' }], [12], [null], [[]]])(
    'shows nothing instead of %j',
    async (wrong) => {
      const { read, value } = show(CompanyDisplay, 'Nordlicht');
      await expect.poll(read).toBe('Nordlicht');

      value.set(wrong);

      await expect.poll(read).toBe('');
    },
  );

  it.each([
    [
      'card label',
      CompanyCardLabel,
      { name: 'Nordlicht', registration: 'FN 1234 x' },
      'Nordlicht',
    ],
    ['table cell', CompanyTableCell, 'Nordlicht', 'Nordlicht'],
    [
      'comparison cell',
      CompanyComparisonCell,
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
    const { read } = show(CompanyDisplay, {
      name: 'Nordlicht',
      website: 'javascript:alert(1)',
    });

    await expect.poll(read).toBe('Nordlicht');
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('filters by some of the options', async () => {
    const changed = edit(CompanyFilter, undefined, {
      options: ['Nordlicht', 'Lindgrün', 'Kettenwerk'],
    });

    await userEvent.click(await screen.findByLabelText('Nordlicht'));
    await userEvent.click(screen.getByLabelText('Lindgrün'));
    expect(changed).toHaveBeenLastCalledWith(['Nordlicht', 'Lindgrün']);

    await userEvent.click(screen.getByLabelText('Nordlicht'));
    expect(changed).toHaveBeenLastCalledWith(['Lindgrün']);
  });

  it('lets people type what to filter by when the market lists nothing', async () => {
    const changed = edit(CompanyFilter);

    await userEvent.type(
      await screen.findByRole('searchbox'),
      ' Nordlicht {Enter}',
    );
    await userEvent.tab();

    expect(changed).toHaveBeenLastCalledWith(['Nordlicht']);
  });

  it('takes a website the way people write it', async () => {
    const changed = edit(CompanyFormInput);

    await userEvent.type(await screen.findByLabelText('Name'), 'Nordlicht');
    await userEvent.type(screen.getByLabelText('Website'), 'nordlicht');
    await screen.findByText('An address looks like www.example.com');
    await userEvent.type(screen.getByLabelText('Website'), '.example');

    expect(changed).toHaveBeenLastCalledWith({
      name: 'Nordlicht',
      website: 'https://nordlicht.example/',
    });
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(CompanySettings);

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
