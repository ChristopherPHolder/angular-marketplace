import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { ApiClientFake } from '@marketplace/core/api/testing';
import { ApiError } from '@marketplace/core/api/util';
import { provideMarketsFakes } from '@marketplace/studio/markets/testing';
import { CreateAMarketPage } from './create-a-market-page';

describe(CreateAMarketPage, () => {
  it('makes a market at an address from its name, and goes on setting it up', async () => {
    const api = openPage();
    api.onPost('markets', ({ body }) => body);

    await fillIn('Old Boats');

    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe('/old-boats/studio/markets/set-up');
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
      screen.getByRole('button', { name: 'Create it and go on' }),
    );
  }

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideMarketsFakes(),
        provideRouter([{ path: '**', component: NextPage }]),
      ],
    });
    TestBed.createComponent(CreateAMarketPage);
    return TestBed.inject(ApiClientFake);
  }
});

@Component({ template: '' })
class NextPage {}
