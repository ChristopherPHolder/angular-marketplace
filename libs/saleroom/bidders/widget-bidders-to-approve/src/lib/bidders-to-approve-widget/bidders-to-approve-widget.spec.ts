import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  BidderRepositoryFake,
  bidderMother,
} from '@marketplace/entities/bidder/testing';
import {
  BiddersSeed,
  provideBiddersFakes,
} from '@marketplace/saleroom/bidders/testing';
import { BiddersToApproveWidget } from '../bidders-to-approve-widget/bidders-to-approve-widget';

describe(BiddersToApproveWidget, () => {
  it('shows no more than the market wants', async () => {
    mountBiddersToApprove({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(bidderMother.list(4).map((one) => one.paddle))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountBiddersToApprove({ label: 'In a tab' });

    await screen.findAllByText(bidderMother.list(1)[0].paddle);
    expect(
      screen.queryByRole('heading', { name: 'Bidders to approve' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountBiddersToApprove({
      seed: { bidders: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nobody waits to be let in');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBiddersToApprove({ seed: { bidders: [] } });

    const words = await screen.findByText('Nobody waits to be let in');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBiddersToApprove({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBiddersToApprove();

    expect(
      (await screen.findAllByText(bidderMother.list(1)[0].paddle)).length,
    ).toBeGreaterThan(0);
  });

  function mountBiddersToApprove({
    seed = {
      bidders: bidderMother.list(4, {
        status: 'registered',
        registeredAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: BiddersSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideBiddersFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(BidderRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BiddersToApproveWidget);
    return repository;
  }
});
