import { signal, twoWayBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { UnitSwitch } from './unit-switch';

describe(UnitSwitch, () => {
  it('goes from centimeters to inches', async () => {
    const unit = signal<'cm' | 'in'>('cm');
    TestBed.createComponent(UnitSwitch, {
      bindings: [twoWayBinding('unit', unit)],
    });

    await userEvent.click(await screen.findByRole('radio', { name: 'in' }));

    expect(unit()).toBe('in');
  });
});
