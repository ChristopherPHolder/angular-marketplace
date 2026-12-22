import { provideLocationMocks } from '@angular/common/testing';
import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { App } from './app';
import { appConfig } from './app.config';

describe(App, () => {
  it('opens on the boats', async () => {
    mountApp();

    expect(await screen.findByRole('heading', { name: 'Boats' })).toBeTruthy();
  });

  it('opens the horses from the menu', async () => {
    const { clickLink } = mountApp();

    await clickLink('Horses');

    expect(await screen.findByRole('heading', { name: 'Horses' })).toBeTruthy();
  });

  it('asks visitors to sign in before checkout, then takes them there', async () => {
    const { clickLink } = mountApp();

    await clickLink('Bag (0)');
    await userEvent.click(
      await screen.findByRole('button', { name: 'Continue as demo user' }),
    );

    expect(
      await screen.findByRole('heading', { name: 'Checkout' }),
    ).toBeTruthy();
  });

  function mountApp() {
    TestBed.configureTestingModule({
      providers: [...appConfig.providers, provideLocationMocks()],
    });
    TestBed.createComponent(App);
    TestBed.inject(Router).initialNavigation();
    return {
      clickLink: async (name: string) =>
        userEvent.click(await screen.findByRole('link', { name })),
    };
  }
});
