import { signal, twoWayBinding, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  apartment,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import { FilterValues, ListingType } from '@marketplace/core/catalog/util';
import { AttributeFilters, OptionCounts } from './attribute-filters';

describe(AttributeFilters, () => {
  it('combines a range, options and yes or no', async () => {
    const { values, find } = mountFilters();

    await userEvent.type(within(await find('Rooms')).getByLabelText('To'), '4');
    await userEvent.click(within(await find('Heating')).getByLabelText('Gas'));
    await userEvent.click(within(await find('Balcony')).getByLabelText('Yes'));

    await expect
      .poll(values)
      .toEqual({ rooms: { max: 4 }, heating: ['Gas'], balcony: true });
  });

  it('forgets a filter that is cleared', async () => {
    const { values } = mountFilters({ rooms: { min: 2 }, balcony: true });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Clear Rooms' }),
    );

    await expect.poll(values).toEqual({ balcony: true });
  });

  it('forgets a list once nothing in it is chosen', async () => {
    const { values, find } = mountFilters({ heating: ['Gas'] });

    await userEvent.click(within(await find('Heating')).getByLabelText('Gas'));

    await expect.poll(values).toEqual({});
  });

  it('asks only what it is told to, in that order', async () => {
    const { find } = mountFilters({}, { names: ['heating', 'rooms'] });
    await find('Heating');

    const groups = screen.getAllByRole('group');

    expect(
      groups.map((one) => one.querySelector('legend')?.textContent),
    ).toEqual(['Heating', 'Rooms']);
  });

  it('takes one answer from a menu', async () => {
    const options = ['Steel', 'Carbon'];
    const type: ListingType = {
      label: 'Bike',
      attributes: [
        {
          name: 'frame',
          label: 'Frame',
          type: 'text',
          filter: 'menu',
          options,
        },
      ],
    };
    const { values } = mountFilters({}, { type });
    const menu = await screen.findByRole('combobox', { name: 'Frame' });

    await userEvent.selectOptions(menu, 'Carbon');
    await expect.poll(values).toEqual({ frame: ['Carbon'] });

    await userEvent.selectOptions(menu, '');
    await expect.poll(values).toEqual({});
  });

  it('shows the first of a long list, and finds the others by their name', async () => {
    const options = Array.from({ length: 30 }, (_, index) => `Brand ${index}`);
    const type: ListingType = {
      label: 'Bike',
      attributes: [
        {
          name: 'brand',
          label: 'Brand',
          type: 'text',
          filter: 'list',
          options,
        },
      ],
    };
    const counts = { brand: new Map([['Brand 29', 4]]) };
    const { find } = mountFilters({}, { type, counts });
    const brand = within(await find('Brand'));
    expect(brand.getAllByRole('checkbox')).toHaveLength(8);
    expect(brand.getByLabelText(/^Brand 29\s+4$/)).toBeInstanceOf(HTMLElement);

    await userEvent.type(brand.getByLabelText('Search in Brand'), 'brand 17');
    await expect.poll(() => brand.getAllByRole('checkbox').length).toBe(1);

    await userEvent.clear(brand.getByLabelText('Search in Brand'));
    await userEvent.click(brand.getByRole('button', { name: 'Show 22 more' }));
    await expect.poll(() => brand.getAllByRole('checkbox').length).toBe(30);
  });

  function mountFilters(
    start: FilterValues = {},
    {
      type = apartment,
      names,
      counts = {},
    }: {
      readonly type?: ListingType;
      readonly names?: readonly string[];
      readonly counts?: OptionCounts;
    } = {},
  ) {
    TestBed.configureTestingModule({ providers: [provideFieldRegistryFake()] });
    const values = signal(start);
    TestBed.createComponent(AttributeFilters, {
      bindings: [
        inputBinding('type', () => type),
        inputBinding('names', () => names),
        inputBinding('counts', () => counts),
        twoWayBinding('values', values),
      ],
    });
    return {
      values,
      find: (name: string) => screen.findByRole('group', { name }),
    };
  }
});
