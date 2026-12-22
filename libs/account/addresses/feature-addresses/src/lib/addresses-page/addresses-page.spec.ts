import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideAddressesFakes } from '@marketplace/account/addresses/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import {
  AddressRepositoryFake,
  addressMother,
} from '@marketplace/entities/address/testing';
import { AddressesPage } from './addresses-page';

describe(AddressesPage, () => {
  it('invites somebody without addresses to add one', async () => {
    const fake = openPage([]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Add an address' }),
    );
    await fillInForm({
      'What you call it': 'Home',
      'Full name': 'Ada Field',
      'Street and number': '3 Ferry Quay',
      'Postal code': '30150',
      City: 'Port Alder',
      Country: 'Spain',
    });
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the address' }),
    );

    await expect.poll(() => screen.queryByRole('dialog')).toBeNull();
    expect(fake.getAddresses()).toMatchObject([
      { label: 'Home', country: 'ES', userId: 'demo:1', use: 'delivery' },
    ]);
  });

  it('changes one', async () => {
    const fake = openPage([HOME, OFFICE]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Office' }),
    );
    await fillInForm({ City: 'Northford' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Save the address' }),
    );

    await expect
      .poll(() => fake.getAddresses().map(({ city }) => city))
      .toEqual([HOME.city, 'Northford']);
  });

  it('removes one', async () => {
    openPage([HOME, OFFICE]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove Office' }),
    );

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Remove Office' }))
      .toBeNull();
    expect(screen.getByRole('button', { name: 'Remove Home' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('keeps the form open when saving fails', async () => {
    const fake = openPage([HOME]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Change Home' }),
    );
    fake.refuse(503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Save the address' }),
    );

    const dialog = await screen.findByRole('dialog');
    expect(await within(dialog).findByRole('alert')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage([HOME], 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(await screen.findByText('Home')).toBeInstanceOf(HTMLElement);
  });

  const HOME = addressMother.build({
    id: 'demo:1',
    userId: 'demo:1',
    label: 'Home',
    preferred: true,
  });
  const OFFICE = addressMother.build({
    id: 'demo:2',
    userId: 'demo:1',
    label: 'Office',
    preferred: false,
  });

  function openPage(
    addresses: readonly (typeof HOME)[],
    refusal?: number,
  ): AddressRepositoryFake {
    TestBed.configureTestingModule({
      providers: [provideAddressesFakes({ addresses }), provideRouter([])],
    });
    const fake = TestBed.inject(AddressRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(AddressesPage);
    return fake;
  }
});
