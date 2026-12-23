import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideWidget } from '@marketplace/core/widgets/util';
import { Seller } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { provideShopfrontFakes } from '@marketplace/selling/shopfront/testing';
import { ShopfrontStatusOptions } from '../shopfront-status-options';
import { ShopfrontStatusWidget } from './shopfront-status-widget';

const full = sellerMother.build({
  id: 'demo:1',
  status: 'active',
  featuredIds: ['demo:1'],
});

describe(ShopfrontStatusWidget, () => {
  it('says what to do next', async () => {
    mount([{ ...full, logo: undefined, cover: undefined, featuredIds: [] }]);

    const tips = await screen.findAllByRole('listitem');

    expect(tips.map(({ textContent }) => textContent)).toEqual([
      'Add a logo or a photo of yourself',
      'Add a wide picture for the top',
    ]);
    expect(screen.getByRole('meter').getAttribute('aria-valuetext')).toBe(
      '40%',
    );
  });

  it('opens the shop again', async () => {
    const fake = mount([{ ...full, status: 'away' }]);

    await userEvent.click(
      await screen.findByRole('button', { name: 'Open again' }),
    );

    await expect
      .poll(async () => (await fake.get('demo:1')).status)
      .toBe('active');
  });

  it('goes away when nothing is missing, but not while the shop is closed', async () => {
    const hides = { whenComplete: 'hide' } as const;
    mount([{ ...full, status: 'away' }], hides);
    await screen.findByRole('button', { name: 'Open again' });
    expect(host()?.hidden).toBe(false);

    await userEvent.click(screen.getByRole('button', { name: 'Open again' }));

    await expect.poll(() => host()?.hidden).toBe(true);
  });

  const host = () => document.querySelector<HTMLElement>('[id^=root]');

  function mount(
    sellers: readonly Seller[],
    options: Partial<ShopfrontStatusOptions> = {},
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideShopfrontFakes({ sellers }),
        provideRouter([]),
        provideWidget({ options }),
      ],
    });
    TestBed.createComponent(ShopfrontStatusWidget);
    return TestBed.inject(SellerRepositoryFake);
  }
});
