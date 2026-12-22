import { signal, twoWayBinding, inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  apartment,
  provideFieldRegistryFake,
} from '@marketplace/core/catalog/testing';
import { FilterValues } from '@marketplace/core/catalog/util';
import { AttributeFilters } from './attribute-filters';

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

  function mountFilters(start: FilterValues = {}) {
    TestBed.configureTestingModule({ providers: [provideFieldRegistryFake()] });
    const values = signal(start);
    TestBed.createComponent(AttributeFilters, {
      bindings: [
        inputBinding('type', () => apartment),
        twoWayBinding('values', values),
      ],
    });
    return {
      values,
      find: (name: string) => screen.findByRole('group', { name }),
    };
  }
});
