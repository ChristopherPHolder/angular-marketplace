import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import {
  FeedsSeed,
  provideFeedsFakes,
} from '@marketplace/catalog-ops/feeds/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  SyncRunRepositoryFake,
  syncRunMother,
} from '@marketplace/entities/sync-run/testing';
import { RowsRejectedWidget } from '../rows-rejected-widget/rows-rejected-widget';

describe(RowsRejectedWidget, () => {
  it('names the groups and what they come to', async () => {
    mountRowsRejected();

    expect((await screen.findAllByRole('rowheader')).length).toBeGreaterThan(0);
  });

  it('shows no more groups than the market wants', async () => {
    mountRowsRejected({ options: { count: 1 } });

    expect(await screen.findAllByRole('rowheader')).toHaveLength(1);
  });

  it('disappears when there is nothing to show', async () => {
    mountRowsRejected({
      seed: { syncRuns: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Nothing was rejected');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountRowsRejected({ seed: { syncRuns: [] } });

    const words = await screen.findByText('Nothing was rejected');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountRowsRejected({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountRowsRejected({
    seed = { syncRuns: syncRunMother.list(4) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: FeedsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideFeedsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(SyncRunRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(RowsRejectedWidget);
    return repository;
  }
});
