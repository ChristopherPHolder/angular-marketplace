import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideDeliveryFakes } from '@marketplace/orders/delivery/testing';
import { DeliveryPreferencesPage } from './delivery-preferences-page';

describe(DeliveryPreferencesPage, () => {
  it('shows the label while somebody chooses, and keeps it', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'A safe place' }),
    );
    await userEvent.type(
      screen.getByRole('textbox', { name: 'Where is it?' }),
      'The blue shed',
    );
    expect(
      await screen.findByText('Nobody there? Put it here: The blue shed'),
    ).toBeInstanceOf(HTMLElement);
    await userEvent.click(
      screen.getByRole('button', { name: 'Saturday, Evening' }),
    );
    await save();

    expect(await screen.findByText('Saved')).toBeInstanceOf(HTMLElement);
    expect(api.writes).toMatchObject([
      {
        method: 'PUT',
        path: PATH,
        body: {
          leaveWith: 'safe-place',
          where: 'The blue shed',
          atHome: ['6-evening'],
        },
      },
    ]);
  });

  it('wants to know where the safe place is', async () => {
    const api = openPage();

    await userEvent.click(
      await screen.findByRole('radio', { name: 'A safe place' }),
    );
    await save();

    expect(
      await screen.findByText('Say where the driver should put it'),
    ).toBeInstanceOf(HTMLElement);
    expect(api.writes).toEqual([]);
  });

  it('can be tried again when it can’t load', async () => {
    const api = openPage((fake) => fake.fail('GET', PATH, 503));
    const again = await screen.findByRole('button', { name: 'Try again' });

    api.onGet(PATH, {});
    await userEvent.click(again);

    expect(await screen.findByRole('button', { name: 'Save' })).toBeInstanceOf(
      HTMLElement,
    );
  });

  const save = async () =>
    userEvent.click(await screen.findByRole('button', { name: 'Save' }));

  const PATH = 'markets/wheels/settings/orders/delivery/delivery-preferences';

  function openPage(
    prepare: (api: ApiClientFake) => void = (api) => api.onGet(PATH, {}),
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideDeliveryFakes(),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const api = TestBed.inject(ApiClientFake);
    prepare(api);
    TestBed.createComponent(DeliveryPreferencesPage);
    return api;
  }
});
