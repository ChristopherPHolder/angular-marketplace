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
import { marketTitle } from '@marketplace/entities/market/model';
import {
  MarketRepositoryFake,
  marketMother,
} from '@marketplace/entities/market/testing';
import {
  ExpansionSeed,
  provideExpansionFakes,
} from '@marketplace/seller-relations/expansion/testing';
import { CrossMarketInvitationsPage } from '../cross-market-invitations-page/cross-market-invitations-page';

describe(CrossMarketInvitationsPage, () => {
  it('shows what there is', async () => {
    const markets = marketMother.list(3, {});
    await openPage({ markets });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Cross-market invitations',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(marketTitle(markets[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      markets: [
        marketMother.build({ id: 'demo:1', name: 'Lantern' }),
        marketMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ markets: marketMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const markets = marketMother.list(1, {});
    await openPage({ markets }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(MarketRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(marketTitle(markets[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ markets: marketMother.list(2, {}) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(() => TestBed.inject(MarketRepositoryFake).getMarkets().length)
      .toBe(1);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = marketMother.list(2);
    await openPage(
      {
        markets: [
          { ...first, status: 'draft' },
          { ...second, status: 'live' },
        ],
      },
      '?status=live',
    );

    expect(
      (await screen.findAllByText(marketTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(marketTitle(first))).toEqual([]);
  });

  async function openPage(seed: ExpansionSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideExpansionFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: CrossMarketInvitationsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(MarketRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
