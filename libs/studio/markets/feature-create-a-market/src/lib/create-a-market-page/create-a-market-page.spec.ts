import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { ApiError } from '@marketplace/core/api/util';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { CreateAMarketPage } from './create-a-market-page';

describe(CreateAMarketPage, () => {
  it('opens a market at an address made from its name', async () => {
    const api = openPage();
    api.onPost('markets', ({ body }) => body);

    await fillIn('Old Boats');

    const studio = await screen.findByRole('link', {
      name: 'Go on in its studio',
    });
    expect(studio.getAttribute('href')).toContain('/old-boats/studio');
    expect(api.writes).toMatchObject([
      {
        body: {
          market: 'old-boats',
          name: 'Old Boats',
          preset: 'app-like',
          like: 'sneakers',
          currency: 'EUR',
        },
      },
    ]);
  });

  it('says so when the address is taken', async () => {
    const api = openPage();
    api.onPost('markets', () => {
      throw new ApiError(409, 'Taken');
    });

    await fillIn('Homes');

    expect(
      await screen.findAllByText(/There is a market at this address already/),
    ).not.toHaveLength(0);
  });

  async function fillIn(name: string) {
    await userEvent.type(
      await screen.findByRole('textbox', { name: /^Name/ }),
      name,
    );
    await userEvent.type(
      screen.getByRole('textbox', { name: /^What it is about/ }),
      'Things from the harbour',
    );
    await userEvent.click(screen.getByRole('radio', { name: 'App like' }));
    await userEvent.click(
      screen.getByRole('button', { name: 'Create the market' }),
    );
  }

  function openPage() {
    TestBed.configureTestingModule({
      providers: [provideMarketsFakes(), provideRouter([])],
    });
    TestBed.createComponent(CreateAMarketPage);
    return TestBed.inject(ApiClientFake);
  }
});
