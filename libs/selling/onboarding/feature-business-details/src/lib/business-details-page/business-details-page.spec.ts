import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { Seller } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { provideOnboardingFakes } from '@marketplace/selling/onboarding/testing';
import { BusinessDetailsPage } from './business-details-page';

const shop = sellerMother.build({
  id: 'demo:7',
  userId: 'demo:1',
  kind: 'professional',
  status: 'active',
  verified: true,
  legalName: 'Harbour Supply Ltd',
  registrationNumber: 'HR 1234',
  contactEmail: 'hello@harbour.invalid',
  contactPhone: undefined,
});

describe(BusinessDetailsPage, () => {
  it('keeps what buyers need to know about a business', async () => {
    const sellers = openPage([shop]);
    await userEvent.type(
      await screen.findByLabelText('Phone for buyers'),
      '+43 1 234567',
    );

    await userEvent.click(screen.getByRole('button', { name: 'Save' }));

    expect(await screen.findByText('Saved')).toBeInstanceOf(HTMLElement);
    expect(sellers.getSellers()).toMatchObject([
      { legalName: 'Harbour Supply Ltd', contactPhone: '+43 1 234567' },
    ]);
  });

  it('says that another name is checked again', async () => {
    openPage([shop]);
    const name = await screen.findByLabelText('Registered name');
    expect(screen.queryByText(/check another name/)).toBeNull();

    await userEvent.type(name, ' & Co');

    expect(screen.getByText(/check another name/)).toBeInstanceOf(HTMLElement);
  });

  it('doesn’t take an address nobody can write to', async () => {
    openPage([shop]);
    const email = await screen.findByLabelText('Email for buyers');

    await userEvent.clear(email);
    await userEvent.type(email, 'hello@');

    expect(
      screen.getByText('This doesn’t look like an email address'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('button', { name: 'Save' }).hasAttribute('disabled'),
    ).toBe(true);
  });

  it('asks private people for nothing, unless they became a business', async () => {
    openPage([{ ...shop, kind: 'private' }]);
    await screen.findByText(/nobody needs this from you/);

    await userEvent.click(
      screen.getByRole('button', { name: 'I sell as a business' }),
    );

    expect(await screen.findByLabelText('Registered name')).toBeInstanceOf(
      HTMLElement,
    );
  });

  function openPage(sellers: readonly Seller[]) {
    TestBed.configureTestingModule({
      providers: [provideOnboardingFakes({ sellers }), provideRouter([])],
    });
    TestBed.createComponent(BusinessDetailsPage);
    return TestBed.inject(SellerRepositoryFake);
  }
});
