import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { bidderTitle } from '@marketplace/entities/bidder/model';
import {
  BidderRepositoryFake,
  bidderMother,
} from '@marketplace/entities/bidder/testing';
import {
  BiddersSeed,
  provideBiddersFakes,
} from '@marketplace/saleroom/bidders/testing';
import { BiddersPage } from '../bidders-page/bidders-page';

describe(BiddersPage, () => {
  it('shows what there is', async () => {
    const bidders = bidderMother.list(3, {});
    await openPage({ bidders });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Bidders' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(bidderTitle(bidders[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      bidders: [
        bidderMother.build({ id: 'demo:1', paddle: 'Lantern' }),
        bidderMother.build({ id: 'demo:2', paddle: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ bidders: bidderMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const bidders = bidderMother.list(1, {});
    await openPage({ bidders }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(BidderRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(bidderTitle(bidders[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({ bidders: bidderMother.list(2, { status: 'registered' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Approve (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(BidderRepositoryFake)
          .getBidders()
          .map(({ status }) => status),
      )
      .toEqual(['approved', 'approved']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = bidderMother.list(2);
    await openPage(
      {
        bidders: [
          { ...first, status: 'registered' },
          { ...second, status: 'approved' },
        ],
      },
      '?status=approved',
    );

    expect(
      (await screen.findAllByText(bidderTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(bidderTitle(first))).toEqual([]);
  });

  async function openPage(seed: BiddersSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideBiddersFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: BiddersPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(BidderRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
