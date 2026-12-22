import { Type, inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { AttributeDefinition } from '@marketplace/core/catalog/util';
import { AddressDisplay } from './address-display/address-display';
import { AddressCardLabel } from './address-card-label/address-card-label';
import { AddressFilter } from './address-filter/address-filter';
import { AddressFormInput } from './address-form-input/address-form-input';
import { AddressComparisonCell } from './address-comparison-cell/address-comparison-cell';
import { AddressTableCell } from './address-table-cell/address-table-cell';
import { AddressSettings } from './address-settings/address-settings';

const attribute: AttributeDefinition = {
  name: 'address',
  label: 'Address',
  type: 'address',
};

describe('fields/address', () => {
  it.each([
    [
      { street: 'Ringstraße 1', postcode: '8010', town: 'Graz', country: 'AT' },
      'Ringstraße 18010 GrazAustriaShow on a map',
    ],
    [
      {
        street: '1 Main St',
        extra: 'Floor 2',
        postcode: '10001',
        town: 'New York',
        country: 'us',
      },
      '1 Main StFloor 2New York 10001United StatesShow on a map',
    ],
  ])('writes %j as %j', async (value, text) => {
    const { read } = show(AddressDisplay, value);

    await expect.poll(read).toBe(text);
  });

  it.each([
    ['Ringstraße 1, Graz'],
    [{ street: 'Ringstraße 1', town: 'Graz' }],
    [{ town: 'Graz', country: 'AT' }],
    [null],
  ])('shows nothing instead of %j', async (wrong) => {
    const { read, value } = show(AddressDisplay, {
      street: 'Ringstraße 1',
      postcode: '8010',
      town: 'Graz',
      country: 'AT',
    });
    await expect.poll(read).toBe('Ringstraße 18010 GrazAustriaShow on a map');

    value.set(wrong);

    await expect.poll(read).toBe('');
  });

  it.each([
    [
      'card label',
      AddressCardLabel,
      { street: 'Ringstraße 1', town: 'Graz', country: 'AT' },
      'Graz',
    ],
    [
      'table cell',
      AddressTableCell,
      { street: 'Ringstraße 1', postcode: '8010', town: 'Graz', country: 'AT' },
      '8010 Graz',
    ],
    [
      'comparison cell',
      AddressComparisonCell,
      { street: 'Ringstraße 1', town: 'Graz', country: 'AT' },
      'Graz, Austria',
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

  it('links to a map with the whole address', async () => {
    show(AddressDisplay, {
      street: 'Ringstraße 1',
      postcode: '8010',
      town: 'Graz',
      country: 'AT',
    });

    const link = await screen.findByRole<HTMLAnchorElement>('link');
    await expect
      .poll(() => new URL(link.href).searchParams.get('query'))
      .toBe('Ringstraße 1, 8010 Graz, AT');
  });

  it('filters by some of the options', async () => {
    const changed = edit(AddressFilter, undefined, {
      options: ['Graz', 'Linz', 'Vienna'],
    });

    await userEvent.click(await screen.findByLabelText('Graz'));
    await userEvent.click(screen.getByLabelText('Linz'));
    expect(changed).toHaveBeenLastCalledWith(['Graz', 'Linz']);

    await userEvent.click(screen.getByLabelText('Graz'));
    expect(changed).toHaveBeenLastCalledWith(['Linz']);
  });

  it('lets people type what to filter by when the market lists nothing', async () => {
    const changed = edit(AddressFilter);

    await userEvent.type(await screen.findByRole('searchbox'), ' Graz {Enter}');
    await userEvent.tab();

    expect(changed).toHaveBeenLastCalledWith(['Graz']);
  });

  it('checks the postcode for the country', async () => {
    const changed = edit(AddressFormInput);

    await userEvent.type(
      await screen.findByLabelText('Street and number'),
      'Ringstraße 1',
    );
    await userEvent.type(screen.getByLabelText('Town'), 'Graz');
    await userEvent.selectOptions(screen.getByLabelText('Country'), 'AT');
    await userEvent.type(screen.getByLabelText('Postcode'), '80');
    await screen.findByText('This is not a postcode in this country');

    await userEvent.type(screen.getByLabelText('Postcode'), '10');

    expect(changed).toHaveBeenLastCalledWith({
      street: 'Ringstraße 1',
      postcode: '8010',
      town: 'Graz',
      country: 'AT',
    });
  });

  it('sets up how the attribute is used', async () => {
    const changed = edit(AddressSettings);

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
