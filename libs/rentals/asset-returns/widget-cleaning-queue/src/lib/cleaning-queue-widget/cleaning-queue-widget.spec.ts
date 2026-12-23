import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  AssetRepositoryFake,
  assetMother,
} from '@marketplace/entities/asset/testing';
import {
  AssetReturnsSeed,
  provideAssetReturnsFakes,
} from '@marketplace/rentals/asset-returns/testing';
import { CleaningQueueWidget } from '../cleaning-queue-widget/cleaning-queue-widget';

describe(CleaningQueueWidget, () => {
  it('shows no more than the market wants', async () => {
    mountCleaningQueue({ options: { count: 2 } });

    await screen.findAllByText(assetMother.list(1)[0].name);
    expect(screen.queryByText(assetMother.list(3)[2].name)).toBeNull();
  });

  it('leaves the heading to a tab around it', async () => {
    mountCleaningQueue({ label: 'In a tab' });

    await screen.findAllByText(assetMother.list(1)[0].name);
    expect(screen.queryByRole('heading', { name: 'To be cleaned' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountCleaningQueue({
      seed: { assets: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('The queue is empty');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountCleaningQueue({ seed: { assets: [] } });

    const words = await screen.findByText('The queue is empty');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountCleaningQueue({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountCleaningQueue();

    expect(
      (await screen.findAllByText(assetMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountCleaningQueue({
    seed = { assets: assetMother.list(4, { status: 'workshop' }) },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: AssetReturnsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideAssetReturnsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(AssetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(CleaningQueueWidget);
    return repository;
  }
});
