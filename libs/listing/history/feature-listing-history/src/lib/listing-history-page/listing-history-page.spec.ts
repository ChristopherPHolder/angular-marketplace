import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { listingTitle } from '@marketplace/entities/listing/model';
import {
  ListingRepositoryFake,
  listingMother,
} from '@marketplace/entities/listing/testing';
import {
  HistorySeed,
  provideHistoryFakes,
} from '@marketplace/listing/history/testing';
import { ListingHistoryPage } from '../listing-history-page/listing-history-page';

describe(ListingHistoryPage, () => {
  it('shows what there is', async () => {
    const listings = listingMother.list(3, { status: 'sold' });
    await openPage({ listings });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Listing history' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(listingTitle(listings[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      listings: [
        listingMother.build({ id: 'demo:1', title: 'Lantern', status: 'sold' }),
        listingMother.build({ id: 'demo:2', title: 'Compass', status: 'sold' }),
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
      { listings: listingMother.list(2, { status: 'sold' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const listings = listingMother.list(1, { status: 'sold' });
    await openPage({ listings }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(ListingRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(listingTitle(listings[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(seed: HistorySeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideHistoryFakes(seed),
        provideRouter(
          [{ path: 'page', component: ListingHistoryPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(ListingRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
