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
import { quoteTitle } from '@marketplace/entities/quote/model';
import {
  QuoteRepositoryFake,
  quoteMother,
} from '@marketplace/entities/quote/testing';
import {
  TradeInSeed,
  provideTradeInFakes,
} from '@marketplace/repairs/trade-in/testing';
import { MyTradeInsPage } from '../my-trade-ins-page/my-trade-ins-page';

describe(MyTradeInsPage, () => {
  it('shows what there is', async () => {
    const quotes = quoteMother.list(3, { kind: 'valuation' });
    await openPage({ quotes });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'My trade-ins' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(quoteTitle(quotes[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      quotes: [
        quoteMother.build({
          id: 'demo:1',
          title: 'Lantern',
          kind: 'valuation',
        }),
        quoteMother.build({
          id: 'demo:2',
          title: 'Compass',
          kind: 'valuation',
        }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage(
      { quotes: quoteMother.list(2, { kind: 'valuation' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const quotes = quoteMother.list(1, { kind: 'valuation' });
    await openPage({ quotes }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(QuoteRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(quoteTitle(quotes[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      quotes: quoteMother.list(2, { kind: 'valuation', status: 'requested' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Decline (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(QuoteRepositoryFake)
          .getQuotes()
          .map(({ status }) => status),
      )
      .toEqual(['declined', 'declined']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = quoteMother.list(2, { kind: 'valuation' });
    await openPage(
      {
        quotes: [
          { ...first, status: 'requested' },
          { ...second, status: 'offered' },
        ],
      },
      '?status=offered',
    );

    expect(
      (await screen.findAllByText(quoteTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(quoteTitle(first))).toEqual([]);
  });

  async function openPage(seed: TradeInSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideTradeInFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: MyTradeInsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(QuoteRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
