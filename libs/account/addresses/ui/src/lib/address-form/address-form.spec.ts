import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { fillInForm } from '@marketplace/core/forms/testing';
import { Address } from '@marketplace/entities/address/model';
import { addressMother } from '@marketplace/entities/address/testing';
import { AddressForm } from './address-form';

describe(AddressForm, () => {
  it('asks for everything a parcel needs', async () => {
    const saved = mountForm();

    await userEvent.click(await save());

    expect(saved).not.toHaveBeenCalled();
    expect(
      document.querySelectorAll('input[aria-invalid="true"]').length,
    ).toBeGreaterThanOrEqual(5);
  });

  it('starts with the address that is changed', async () => {
    const saved = mountForm(
      addressMother.build({ label: 'Home', city: 'Port Alder' }),
    );

    await fillInForm({ 'What you call it': 'Old home' });
    await userEvent.click(await save());

    expect(saved).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ label: 'Old home', city: 'Port Alder' }),
    );
  });

  it('lets somebody take a note back', async () => {
    const saved = mountForm(
      addressMother.build({ instructions: 'Ring twice' }),
    );

    await userEvent.clear(await screen.findByLabelText(/Note for the driver/));
    await userEvent.click(await save());

    expect(saved).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ instructions: '' }),
    );
  });

  const save = () => screen.findByRole('button', { name: 'Save the address' });

  function mountForm(address?: Address) {
    const saved = vi.fn();
    TestBed.createComponent(AddressForm, {
      bindings: [
        inputBinding('address', () => address),
        outputBinding('saved', saved),
      ],
    });
    return saved;
  }
});
