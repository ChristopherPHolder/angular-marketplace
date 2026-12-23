import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  CompetitorWatchSeed,
  provideCompetitorWatchFakes,
} from '@marketplace/contract-pricing/competitor-watch/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { listingTitle } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import { TrackedCompetitorPricesPage } from '../tracked-competitor-prices-page/tracked-competitor-prices-page';

describe(TrackedCompetitorPricesPage, () => {
  it('shows what there is', async () => {
    const listings = listingMother.list(3, {});
    await openPage({ listings });

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: 'Tracked competitor prices',
      }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(listingTitle(listings[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      listings: [
        listingMother.build({ id: 'demo:1', title: 'Lantern' }),
        listingMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ listings: listingMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const listings = listingMother.list(1, {});
    await openPage({ listings }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ListingRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(listingTitle(listings[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('removes what was chosen, after asking', async () => {
    await openPage({ listings: listingMother.list(2, {}) });

    await userEvent.click((await screen.findAllByRole('checkbox'))[1]);
    await userEvent.click(
      await screen.findByRole('button', { name: 'Remove' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Really remove them' }),
    );

    await expect
      .poll(() => TestBed.inject(ListingRepositoryFake).getListings().length)
      .toBe(1);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = listingMother.list(2);
    await openPage(
      {
        listings: [
          { ...first, status: 'draft' },
          { ...second, status: 'review' },
        ],
      },
      '?status=review',
    );

    expect(
      (await screen.findAllByText(listingTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(listingTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: CompetitorWatchSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        provideCompetitorWatchFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: TrackedCompetitorPricesPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ListingRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
