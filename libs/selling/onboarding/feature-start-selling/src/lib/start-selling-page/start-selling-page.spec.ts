import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import {
  OnboardingSeed,
  provideOnboardingFakes,
} from '@marketplace/selling/onboarding/testing';
import { StartSellingPage } from './start-selling-page';

const shop = sellerMother.build({
  id: 'demo:7',
  userId: 'demo:1',
  name: 'Pier 9',
  kind: 'private',
  status: 'active',
  about: undefined,
});

describe(StartSellingPage, () => {
  it('asks for a shop with three answers', async () => {
    const sellers = openPage();
    const send = await screen.findByRole('button', { name: 'Ask for a shop' });
    expect(send.hasAttribute('disabled')).toBe(true);

    await userEvent.click(screen.getByRole('radio', { name: /business/ }));
    await userEvent.type(
      screen.getByLabelText('Name of your shop'),
      'Harbour Bikes',
    );
    await userEvent.type(screen.getByLabelText('City'), 'Port Alder');
    await userEvent.click(send);

    expect(await screen.findByText(/We are looking at it/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(sellers.getSellers()).toMatchObject([
      {
        name: 'Harbour Bikes',
        kind: 'professional',
        city: 'Port Alder',
        status: 'pending',
      },
    ]);
  });

  it('leads to the work once the shop is open', async () => {
    openPage({ sellers: [shop] });

    const start = await screen.findByRole('link', { name: 'Start working' });

    expect(start.getAttribute('href')).toBe('/wheels/sign-in/choose-a-company');
    expect(screen.queryByRole('meter')).toBeNull();
  });

  it('says what is left to do until buyers come', async () => {
    openPage({ sellers: [shop], permissions: ['selling.editor.view'] });

    const meter = await screen.findByRole('meter');

    expect(meter.getAttribute('aria-valuetext')).toBe('0 of 2');
    expect(
      screen.getByRole('link', { name: 'Show people who you are' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('tells somebody whose shop was closed where to turn', async () => {
    openPage({ sellers: [{ ...shop, status: 'blocked' }] });

    expect(await screen.findByText(/Write to us/)).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('link', { name: 'Start working' })).toBeNull();
  });

  function openPage(seed: OnboardingSeed = {}) {
    TestBed.configureTestingModule({
      providers: [provideOnboardingFakes(seed), provideRouter([])],
    });
    TestBed.createComponent(StartSellingPage);
    return TestBed.inject(SellerRepositoryFake);
  }
});
