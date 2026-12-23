import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideWebAddressesFakes } from '@marketplace/studio/web-addresses/testing';
import { WebAddressesRow } from '../read-web-addresses';
import { WebAddressesPage } from '../web-addresses-page/web-addresses-page';

describe(WebAddressesPage, () => {
  it('shows every line', async () => {
    openPage();

    expect(
      await screen.findByRole('rowheader', { name: 'wheels.example' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      await screen.findByRole('rowheader', { name: 'www.wheels.example' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('finds a line by a word in it', async () => {
    openPage();
    await screen.findByRole('rowheader', { name: 'wheels.example' });

    await userEvent.type(screen.getByRole('searchbox'), 'www.wheels.example');

    await expect
      .poll(() => screen.queryByRole('rowheader', { name: 'wheels.example' }))
      .toBeNull();
    expect(
      screen.getByRole('rowheader', { name: 'www.wheels.example' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('removes a line, and brings it back', async () => {
    const api = openPage();
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove wheels.example' }),
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Bring it back' }),
    );

    expect(
      await screen.findByRole('rowheader', { name: 'wheels.example' }),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toHaveLength(2);
  });

  it('puts a line back when it can’t be removed', async () => {
    const api = openPage();
    api.fail('PUT', PATH, 503);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove wheels.example' }),
    );

    expect(
      await screen.findByText('We couldn’t keep that. Try it again.'),
    ).toBeInstanceOf(HTMLElement);
    expect(
      screen.getByRole('rowheader', { name: 'wheels.example' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('switches one on or off', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('switch', { name: 'wheels.example: Main one' }),
    );

    await expect
      .poll(() => api.writes)
      .toMatchObject([
        { body: { rows: [{ id: 'row-1', mainOne: false }, {}] } },
      ]);
  });

  const PATH = 'markets/wheels/settings/studio/web-addresses/web-addresses';
  const ROWS: readonly WebAddressesRow[] = [
    {
      id: 'row-1',
      address: 'wheels.example',
      market: 'Wheels',
      certificateUntil: '2026-08-01',
      mainOne: true,
    },
    {
      id: 'row-2',
      address: 'www.wheels.example',
      market: 'Wheels',
      certificateUntil: '2026-08-01',
      mainOne: false,
    },
  ];

  function openPage(rows = ROWS) {
    TestBed.configureTestingModule({
      providers: [
        provideWebAddressesFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake).onGet(PATH, { rows });
    TestBed.createComponent(WebAddressesPage);
    return api;
  }
});
