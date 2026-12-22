import { inputBinding, outputBinding } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  ActionsFake,
  provideActionsFake,
} from '@marketplace/core/actions/testing';
import { fillInForm } from '@marketplace/core/forms/testing';
import { Session } from '@marketplace/core/session/util';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { BidRepositoryFake } from '@marketplace/entities/bid/testing';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  AuctionsSeed,
  provideAuctionsFakes,
} from '@marketplace/purchase/auctions/testing';
import { BidBoxOptions } from '../bid-box-options';
import { BidBoxSettings } from '../bid-box-settings/bid-box-settings';
import { BidBoxWidget } from '../bid-box-widget/bid-box-widget';

const listing = listingMother.build({
  id: 'demo:1',
  title: 'Wall clock',
  status: 'live',
  saleMode: 'auction',
  price: { amount: 200, currency: 'EUR' },
  bids: 2,
  endsAt: new Date(Date.now() + 86_400_000).toISOString(),
});

describe(BidBoxWidget, () => {
  it('asks for a little more than the highest bid', async () => {
    mountBidBox({ design: 'simple', seed: { listings: [listing], bids: [] } });

    expect(
      ((await screen.findByLabelText('Your bid')) as HTMLInputElement).value,
    ).toBe('210');
    expect(screen.getByText('At least €210')).toBeInstanceOf(HTMLElement);
  });

  it('hands in the bid of whoever is signed in', async () => {
    mountBidBox({ design: 'simple', seed: { listings: [listing], bids: [] } });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Place your bid' }),
    );

    expect(await screen.findByText('Your bid of €210 is in')).toBeInstanceOf(
      HTMLElement,
    );
    expect(TestBed.inject(BidRepositoryFake).getBids()).toMatchObject([
      { listingId: 'demo:1', bidderId: 'demo:9', amount: { amount: 210 } },
    ]);
  });

  it('asks who it is first', async () => {
    mountBidBox({ design: 'simple', user: null });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Place your bid' }),
    );

    await expect
      .poll(() => TestBed.inject(ActionsFake).ran())
      .toEqual([{ name: 'sign-in.start', params: {} }]);
  });

  it('has the next bids ready where it has to be quick', async () => {
    mountBidBox({ design: 'live', seed: { listings: [listing], bids: [] } });

    await userEvent.click(await screen.findByRole('button', { name: '€230' }));

    expect(await screen.findByText('Your bid of €230 is in')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('says nothing about others while bids are secret', async () => {
    mountBidBox({ design: 'sealed' });

    expect(
      await screen.findByRole('button', { name: 'Hand in your bid' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByText('Highest bid')).toBeNull();
  });

  it('says what it went for once it is over', async () => {
    mountBidBox({
      seed: {
        listings: [{ ...listing, endsAt: '2020-01-01T00:00:00Z' }],
        bids: [],
      },
    });

    expect(
      await screen.findByText('This auction is over. It ended at €200'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('needs a page that is about one', async () => {
    mountBidBox({ context: {} });

    expect(
      await screen.findByText('Open a listing to see this'),
    ).toBeInstanceOf(HTMLElement);
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBidBox({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('hands over what was changed in the studio', async () => {
    const optionsChange = mountSettings({});

    await fillInForm({ Heading: 'Something of our own' });
    await userEvent.click(
      screen.getByRole('button', { name: 'Use these settings' }),
    );

    await expect
      .poll(() => optionsChange.mock.lastCall?.[0])
      .toMatchObject({ title: 'Something of our own' });
  });

  function mountBidBox({
    user = 'demo:9',
    seed = { listings: [listing] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly user?: string | null;
    readonly seed?: AuctionsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget({ context: { listingId: 'demo:1' }, ...placed }),
        provideAuctionsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideActionsFake(),
      ],
    });
    const repository = TestBed.inject(ListingRepositoryFake);
    repository.refuse(refusal);
    TestBed.inject(Session).use(
      user ? { id: user, name: 'Ada Field', permissions: [] } : undefined,
    );
    TestBed.createComponent(BidBoxWidget);
    return repository;
  }

  function mountSettings(options: Partial<BidBoxOptions>) {
    const optionsChange = vi.fn<(options: Partial<BidBoxOptions>) => void>();
    TestBed.createComponent(BidBoxSettings, {
      bindings: [
        inputBinding('options', () => options),
        outputBinding('optionsChange', optionsChange),
      ],
    });
    return optionsChange;
  }
});
