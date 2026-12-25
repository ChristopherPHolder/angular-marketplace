import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { Listing } from '@marketplace/entities/listing/model';
import { listingMother } from '@marketplace/entities/listing/testing';
import { Seller, SELLER_KIND } from '@marketplace/entities/seller/model';
import {
  SellerRepositoryFake,
  sellerMother,
} from '@marketplace/entities/seller/testing';
import { provideSellersFakes } from '@marketplace/listing/sellers/testing';
import { screen, within } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { SellerProfilePage } from '../seller-profile-page/seller-profile-page';

describe(SellerProfilePage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(SELLER_KIND.titleOf(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(SELLER_KIND.titleOf(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(SELLER_KIND.titleOf(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('leaves the record of it to those who work with it', async () => {
    openPage();

    await screen.findAllByText(SELLER_KIND.titleOf(ONE));
    expect(screen.queryByText('Reviews')).toBeNull();
  });

  it('shows what this seller sells, the best first', async () => {
    const from = (id: string, title: string, sellerId = ONE.id) =>
      listingMother.build({ id, title, sellerId, status: 'live' });
    openPage({
      seller: { ...ONE, featuredIds: ['demo:12', 'demo:13'] },
      listings: [
        from('demo:11', 'Hall mirror'),
        from('demo:12', 'Oak bench'),
        from('demo:13', 'Not theirs', 'demo:9'),
        listingMother.build({
          id: 'demo:14',
          title: 'Not ready yet',
          sellerId: ONE.id,
          status: 'draft',
        }),
      ],
    });

    const shopWindow = await screen.findByRole('list', {
      name: 'In the window',
    });
    expect(within(shopWindow).getByText('Oak bench')).toBeInstanceOf(
      HTMLElement,
    );
    const others = await screen.findByRole('list', { name: 'For sale' });
    expect(within(others).getByText('Hall mirror')).toBeInstanceOf(HTMLElement);
    expect(within(others).queryByText('Oak bench')).toBeNull();
    expect(screen.queryByText('Not theirs')).toBeNull();
    expect(screen.queryByText('Not ready yet')).toBeNull();
  });

  it('says which business it is, and nothing of the kind about others', async () => {
    const business = {
      ...ONE,
      kind: 'professional',
      legalName: 'Harbour Supply Ltd',
      contactEmail: 'hello@harbour.invalid',
    } as const;
    openPage({ seller: business });
    expect(await screen.findByText('Harbour Supply Ltd')).toBeInstanceOf(
      HTMLElement,
    );
    TestBed.resetTestingModule();

    openPage({ seller: { ...business, kind: 'private' } });

    await screen.findAllByText(SELLER_KIND.titleOf(ONE));
    expect(screen.queryByText('Harbour Supply Ltd')).toBeNull();
    expect(screen.queryByText('hello@harbour.invalid')).toBeNull();
  });

  it('offers only what this market can do', async () => {
    openPage({ unavailable: [] });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Write a message' }),
    );
    await userEvent.click(screen.getByRole('button', { name: 'More' }));

    expect(TestBed.inject(ActionsFake).ran()).toEqual([
      { name: 'message.start', params: { sellerId: ONE.id } },
    ]);
  });

  const ONE = sellerMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    unavailable = [],
    seller = ONE,
    listings = [],
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly unavailable?: readonly string[];
    readonly seller?: Seller;
    readonly listings?: readonly Listing[];
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideSellersFakes({ sellers: [seller], listings }),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    TestBed.inject(ActionsFake).setUnavailable(...unavailable);
    const fake = TestBed.inject(SellerRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(SellerProfilePage);
    return fake;
  }
});
