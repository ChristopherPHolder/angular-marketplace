import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { provideLayoutsFakes } from '@marketplace/studio/layouts/testing';
import { PagesPage } from './pages-page';

describe(PagesPage, () => {
  it('starts with the pages the market arranged itself', async () => {
    openPage();

    const page = await screen.findByRole('link', { name: /Listing details/ });

    expect(page.textContent).toContain('Two columns');
    expect(page.textContent).toContain('3 widgets');
    expect(page.getAttribute('href')).toBe(
      '/sneakers/studio/layouts/layout-editor?pageName=listing-details',
    );
    expect(screen.queryByRole('link', { name: /Landing/ })).toBeNull();
  });

  it('finds every other page by its name', async () => {
    openPage();

    await userEvent.type(await screen.findByRole('searchbox'), 'land');

    const page = await screen.findByRole('link', { name: /Landing/ });
    expect(page.textContent).toContain('As it comes');
    expect(screen.queryByRole('link', { name: /Listing details/ })).toBeNull();
  });

  it('can be tried again when it fails', async () => {
    openPage((api) => api.fail('GET', 'markets/sneakers/draft'));

    await screen.findByText('We couldn’t load the pages');
    await screen.findByRole('button', { name: /again/i });
  });

  function openPage(prepare?: (api: ApiClientFake) => void) {
    TestBed.configureTestingModule({
      providers: [provideLayoutsFakes(), provideRouter([])],
    });
    prepare?.(TestBed.inject(ApiClientFake));
    TestBed.createComponent(PagesPage);
  }
});
