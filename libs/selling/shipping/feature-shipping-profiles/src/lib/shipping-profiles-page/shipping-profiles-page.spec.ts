import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ApiClientFake,
  provideApiClientFake,
} from '@marketplace/core/api/testing';
import { provideShippingFakes } from '@marketplace/selling/shipping/testing';
import { ShippingProfile } from '@marketplace/selling/shipping/util';
import { ShippingProfilesPage } from './shipping-profiles-page';

const PATH = 'markets/wheels/areas/selling/shipping-profiles';
const parcels: ShippingProfile = {
  id: 'small',
  name: 'Small parcels',
  readyInDays: 1,
  regions: [{ region: 'home', shipping: 4, fromDays: 1, toDays: 3 }],
};

describe(ShippingProfilesPage, () => {
  it('shows what a change means for buyers before it is saved', async () => {
    openPage();
    await press('Change Small parcels');

    await userEvent.type(
      screen.getByRole('spinbutton', { name: /Free from/ }),
      '50',
    );

    const table = screen.getByRole('table', { name: 'What buyers see' });
    expect(within(table).getByText('Free')).toBeInstanceOf(HTMLElement);
  });

  it('starts a new one from one that is there', async () => {
    const { sent } = openPage();
    await press('Copy Small parcels');

    await press('Save');

    await expect
      .poll(sent)
      .toMatchObject([
        { name: 'Small parcels' },
        { name: 'Copy of Small parcels', regions: parcels.regions },
      ]);
  });

  it('says what is missing', async () => {
    const { sent } = openPage();
    await press('Add a profile');

    await press('Save');

    expect(
      await screen.findByText('Give it a name you find again'),
    ).toBeInstanceOf(HTMLElement);
    expect(sent()).toBeUndefined();
  });

  it('always keeps one', async () => {
    openPage();
    await screen.findByText('Small parcels');

    expect(screen.queryByRole('button', { name: /Remove/ })).toBeNull();
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));

  function openPage() {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideShippingFakes(),
        provideApiClientFake(),
      ],
    });
    const api = TestBed.inject(ApiClientFake)
      .onGet(PATH, [parcels])
      .onPut(PATH, ({ body }) => body);
    TestBed.createComponent(ShippingProfilesPage);
    return { sent: () => api.writes.at(-1)?.body };
  }
});
