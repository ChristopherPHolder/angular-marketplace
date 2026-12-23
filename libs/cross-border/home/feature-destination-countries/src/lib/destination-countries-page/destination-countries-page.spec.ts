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
import {
  HomeSeed,
  provideHomeFakes,
} from '@marketplace/cross-border/home/testing';
import { marketTitle } from '@marketplace/entities/market/model';
import {
  MarketRepositoryFake,
  marketMother,
} from '@marketplace/entities/market/testing';
import { DestinationCountriesPage } from '../destination-countries-page/destination-countries-page';

describe(DestinationCountriesPage, () => {
  it('shows what there is', async () => {
    const markets = marketMother.list(3, {});
    await openPage({ markets });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Destination countries',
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

  it('does the same with several at once', async () => {
    await openPage({ markets: marketMother.list(2, { status: 'draft' }) });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Put it online (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(MarketRepositoryFake)
          .getMarkets()
          .map(({ status }) => status),
      )
      .toEqual(['live', 'live']);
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

  async function openPage(seed: HomeSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideHomeFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: DestinationCountriesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(MarketRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
