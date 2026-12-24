import { inputBinding, outputBinding, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  apartment,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import { FilterValues, ListingType } from '@marketplace/core/catalog/util';
import { useMarket } from '@marketplace/core/configuration/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { FilterFields } from './filter-fields';

const bike: ListingType = { label: 'Bike', attributes: [] };

describe(FilterFields, () => {
  it('asks what only the chosen type has', async () => {
    mountFields({ draft: { type: ['bike'] } });
    expect(screen.queryByRole('checkbox', { name: 'Heat pump' })).toBeNull();

    await choose('Apartment');

    expect(
      await screen.findByRole('checkbox', { name: 'Heat pump' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('keeps the price when the type changes, and forgets the rest', async () => {
    const { changes } = mountFields({
      draft: { type: ['apartment'], price: { min: 100 }, heating: ['Gas'] },
    });

    await choose('Bike');

    expect(changes.at(-1)).toEqual({
      type: ['bike'],
      price: { min: 100 },
      heating: [],
    });
  });

  it('takes one end of the price without the other', async () => {
    const { changes } = mountFields({ draft: { price: { min: 100 } } });

    await userEvent.type(await screen.findByLabelText('Highest price'), '9');
    await userEvent.clear(screen.getByLabelText('Lowest price'));

    expect(changes).toEqual([
      { price: { min: 100, max: 9 } },
      { price: { min: undefined, max: 9 } },
    ]);
  });

  it('doesn’t ask for the type where there is only one', async () => {
    mountFields({ catalog: { apartment } });

    expect(await screen.findByRole('checkbox', { name: 'Gas' })).toBeInstanceOf(
      HTMLElement,
    );
    expect(screen.queryByLabelText('What')).toBeNull();
  });

  it('asks in the order of the market, and in which currency', async () => {
    const { changes } = mountFields({
      catalog: { apartment },
      asks: ['heating', 'currency', 'price', 'rooms'],
      currencies: ['EUR', 'USD'],
    });
    await screen.findByRole('group', { name: 'Heating' });

    const names = screen
      .getAllByRole('group')
      .map((group) => group.querySelector('legend')?.textContent);
    expect(names).toEqual(['Heating', 'Price', 'Rooms']);

    await userEvent.selectOptions(screen.getByLabelText('Currency'), 'USD');
    expect(changes).toEqual([{ currency: ['USD'] }]);
  });
});

const choose = async (name: string) =>
  userEvent.selectOptions(
    await screen.findByLabelText('What'),
    await screen.findByRole('option', { name }),
  );

function mountFields({
  draft = {},
  catalog = { apartment, bike },
  asks = [],
  currencies,
}: {
  readonly asks?: readonly string[];
  readonly currencies?: readonly string[];
  readonly draft?: FilterValues;
  readonly catalog?: Record<string, ListingType>;
}) {
  const current = signal(draft);
  const changes: FilterValues[] = [];
  TestBed.configureTestingModule({ providers: [provideFieldRegistryFake()] });
  useMarket({
    market: 'wheels',
    catalog,
    ...(currencies && { selling: { currencies } }),
  });
  TestBed.createComponent(FilterFields, {
    bindings: [
      inputBinding('draft', current),
      inputBinding('asks', () => asks),
      outputBinding<FilterValues>('changed', (change) => {
        changes.push(change);
        current.update((before) => ({ ...before, ...change }));
      }),
    ],
  });
  return { changes };
}
