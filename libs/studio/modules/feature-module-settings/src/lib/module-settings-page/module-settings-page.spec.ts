import { inputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { ModuleSettingsPage } from './module-settings-page';

describe(ModuleSettingsPage, () => {
  it('leads to the pages and widgets it brings', async () => {
    openPage('listing/details');

    const page = await screen.findByRole('link', { name: 'Listing details' });
    expect(page.getAttribute('href')).toContain(
      'layout-editor?pageName=listing-details',
    );
    expect(screen.getByRole('link', { name: 'Gallery' })).toBeTruthy();
  });

  it('says what it needs', async () => {
    openPage('purchase/checkout');

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Checkout' }),
    );

    expect(screen.getByRole('link', { name: 'Bag' })).toBeTruthy();
    await screen.findByText('Only you see this so far');
  });

  it('says so when there is no such module', async () => {
    openPage('purchase/teapots');

    await screen.findByText('There is no module like that');
  });

  function openPage(module: string) {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes(), provideRouter([])],
    });
    TestBed.createComponent(ModuleSettingsPage, {
      bindings: [inputBinding('module', () => module)],
    });
  }
});
