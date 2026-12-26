import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen, within } from '@testing-library/dom';
import { Bid } from '@marketplace/entities/bid/model';
import { bidMother } from '@marketplace/entities/bid/testing';
import { provideAuctionsFakes } from '@marketplace/purchase/auctions/testing';
import { MyBidsPage } from './my-bids-page';

describe(MyBidsPage, () => {
  it('leads to the checkout, and to where somebody was quicker', async () => {
    openPage([
      bid('clock', 'won', 210),
      bid('vase', 'outbid', 40),
      bid('chair', 'lost', 30),
    ]);

    const pay = await screen.findByRole('link', { name: 'Pay €210' });
    await expect
      .poll(() => pay.getAttribute('href'))
      .toBe('/wheels/purchase/checkout?bidId=demo:clock');
    expect(
      screen
        .getAllByRole('heading', { level: 2 })
        .map(({ textContent }) => textContent?.trim()),
    ).toEqual(['Pay for what you won', 'Running now', 'Over']);
    const outbid = screen.getByText('vase').closest('li') as HTMLElement;
    expect(
      within(outbid).getByRole('link', { name: 'Bid more' }),
    ).toBeInstanceOf(HTMLElement);
  });

  it('says what to do for somebody who never bid', async () => {
    openPage([]);

    expect(
      await screen.findByText('You haven’t bid on anything yet'),
    ).toBeInstanceOf(HTMLElement);
  });

  const bid = (id: string, status: Bid['status'], amount: number) =>
    bidMother.build({
      id: `demo:${id}`,
      listingId: `demo:${id}`,
      listingName: id,
      status,
      amount: { amount, currency: 'EUR' },
      endsAt: new Date(Date.now() + 86_400_000).toISOString(),
    });

  function openPage(bids: readonly Bid[]) {
    TestBed.configureTestingModule({
      providers: [
        provideAuctionsFakes({ bids, listings: [] }),
        provideRouter([]),
      ],
    });
    TestBed.createComponent(MyBidsPage);
  }
});
