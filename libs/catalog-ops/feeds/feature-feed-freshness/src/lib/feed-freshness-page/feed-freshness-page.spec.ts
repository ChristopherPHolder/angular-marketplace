import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  FeedsSeed,
  provideFeedsFakes,
} from '@marketplace/catalog-ops/feeds/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { syncRunTitle } from '@marketplace/entities/sync-run/model';
import {
  SyncRunRepositoryFake,
  syncRunMother,
} from '@marketplace/entities/sync-run/testing';
import { FeedFreshnessPage } from '../feed-freshness-page/feed-freshness-page';

describe(FeedFreshnessPage, () => {
  it('shows the newest', async () => {
    openPage({ syncRuns: [syncRunMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          syncRunTitle(syncRunMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('says so when there is nothing yet', async () => {
    openPage({ syncRuns: [] });

    expect(await screen.findByText('Nothing here yet')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({}, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(syncRunTitle(syncRunMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Product feeds/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/catalog-ops/feeds');
  });

  function openPage(seed: FeedsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideFeedsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(SyncRunRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(FeedFreshnessPage);
    return fake;
  }
});
