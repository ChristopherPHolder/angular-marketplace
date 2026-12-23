import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { provideVenuesFakes } from '@marketplace/venues/halls/testing';
import { ZoneSales } from './zone-sales';

describe(ZoneSales, () => {
  it('says what is left at each price', async () => {
    openList({ places: 40, left: 12 });

    await screen.findByText('12 left');
    const meter = screen.getByRole('meter', { name: 'Front' });
    expect(meter.getAttribute('aria-valuetext')).toBe('12 of 40 left');
  });

  it('says so when a price is sold out', async () => {
    openList({ places: 40, left: 0 });

    await screen.findByText('Nothing left');
  });

  function openList(numbers: { places: number; left: number }): void {
    TestBed.configureTestingModule({ providers: [provideVenuesFakes()] });
    const zone = {
      id: 'front',
      name: 'Front',
      color: '1',
      price: { amount: 40, currency: 'EUR' },
      places: ['A'],
    };
    TestBed.createComponent(ZoneSales, {
      bindings: [
        inputBinding('zones', () => [{ zone, full: 1600, ...numbers }]),
      ],
    });
  }
});
