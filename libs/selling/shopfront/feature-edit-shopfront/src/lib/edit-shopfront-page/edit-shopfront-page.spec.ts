import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { UPLOADED, provideUploadsFake } from '@marketplace/core/media/testing';
import { listingMother } from '@marketplace/entities/listing/testing';
import { Seller } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { provideShopfrontFakes } from '@marketplace/selling/shopfront/testing';
import { EditShopfrontPage } from './edit-shopfront-page';

const shop = (changes: Partial<Seller> = {}) =>
  sellerMother.build({
    id: 'demo:1',
    name: 'Harbour Supply',
    status: 'active',
    featuredIds: [],
    ...changes,
  });

describe(EditShopfrontPage, () => {
  it('shows a change before it is saved', async () => {
    const fake = openPage([shop()]);
    const name = await screen.findByLabelText('Name');

    await userEvent.clear(name);
    await userEvent.type(name, 'Lamp Harbour');

    const preview = screen.getByRole('group', { name: 'What buyers see' });
    expect(await within(preview).findByText(/Lamp Harbour/)).toBeInstanceOf(
      HTMLElement,
    );
    expect(await nameOf(fake)).toBe('Harbour Supply');

    await press('Save');

    await expect.poll(() => nameOf(fake)).toBe('Lamp Harbour');
  });

  it('puts things in the window, in the order somebody chose them', async () => {
    const fake = openPage([shop()]);

    await userEvent.click(
      await screen.findByRole('checkbox', { name: /^Rug/ }),
    );
    await userEvent.click(screen.getByRole('checkbox', { name: /^Lamp/ }));
    await press('Save');

    await expect
      .poll(async () => (await fake.get('demo:1')).featuredIds)
      .toEqual(['demo:2', 'demo:1']);
  });

  it('takes a new logo as soon as it has arrived', async () => {
    const fake = openPage([shop({ logo: undefined })]);
    await screen.findByText('Add a logo or a photo of yourself');

    const [field] = document.querySelectorAll<HTMLInputElement>(
      'selling-shop-picture input[type=file]',
    );
    await userEvent.upload(
      field,
      new File(['pixels'], 'logo.png', { type: 'image/png' }),
    );
    await expect
      .poll(() => screen.queryByText('Add a logo or a photo of yourself'))
      .toBeNull();
    await press('Save');

    await expect
      .poll(async () => (await fake.get('demo:1')).logo)
      .toEqual(UPLOADED);
  });

  it('closes for a while, and opens again', async () => {
    const fake = openPage([shop()]);
    const status = async () => (await fake.get('demo:1')).status;

    await userEvent.click(
      await screen.findByRole('switch', { name: 'Closed for a while' }),
    );
    await expect.poll(status).toBe('away');
    expect(await screen.findByText(/says that you are away/)).toBeInstanceOf(
      HTMLElement,
    );

    await userEvent.click(
      screen.getByRole('switch', { name: 'Closed for a while' }),
    );
    await expect.poll(status).toBe('active');
  });

  it('shows the way to somebody without a shop', async () => {
    openPage([]);

    expect(
      await screen.findByRole('link', { name: 'Start selling' }),
    ).toBeInstanceOf(HTMLElement);
  });

  const press = async (name: string) =>
    userEvent.click(await screen.findByRole('button', { name }));
  const nameOf = async (fake: SellerRepositoryFake) =>
    (await fake.get('demo:1')).name;

  function openPage(sellers: readonly Seller[]) {
    TestBed.configureTestingModule({
      providers: [
        provideShopfrontFakes({
          sellers,
          listings: ['Lamp', 'Rug'].map((title, index) =>
            listingMother.build({
              id: `demo:${index + 1}`,
              title,
              status: 'live',
            }),
          ),
        }),
        provideUploadsFake(),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(EditShopfrontPage);
    return TestBed.inject(SellerRepositoryFake);
  }
});
