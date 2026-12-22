import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { PlaceFinder } from './place-finder';

describe(PlaceFinder, () => {
  it('finds a page by a few letters of it, or of its part', async () => {
    const chosen: string[] = [];
    TestBed.configureTestingModule({ providers: [provideMarket({})] });
    TestBed.createComponent(PlaceFinder, {
      bindings: [
        inputBinding('places', () => [
          { path: 'staff/shifts', label: 'Shifts', area: 'Staff' },
          { path: 'warehouse/picking', label: 'Picking', area: 'Warehouse' },
          { path: 'warehouse/packing', label: 'Packing', area: 'Warehouse' },
        ]),
        outputBinding('chosen', (path: string) => chosen.push(path)),
      ],
    });
    TestBed.tick();

    await userEvent.click(screen.getByRole('button', { name: 'Find a page' }));
    await userEvent.type(await screen.findByRole('combobox'), 'ware');
    expect(await screen.findAllByRole('option')).toHaveLength(2);
    await userEvent.click(screen.getByRole('option', { name: /Packing/ }));

    expect(chosen).toEqual(['warehouse/packing']);
    expect(screen.queryByRole('combobox')).toBeNull();
  });
});
