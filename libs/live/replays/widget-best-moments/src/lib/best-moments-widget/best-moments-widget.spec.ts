import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LiveShowRepositoryFake,
  liveShowMother,
} from '@marketplace/entities/live-show/testing';
import {
  ReplaysSeed,
  provideReplaysFakes,
} from '@marketplace/live/replays/testing';
import { BestMomentsWidget } from '../best-moments-widget/best-moments-widget';

describe(BestMomentsWidget, () => {
  it('shows no more than the market wants', async () => {
    mountBestMoments({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(liveShowMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountBestMoments({ label: 'In a tab' });

    await screen.findAllByText(liveShowMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Best moments' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountBestMoments({ seed: { liveShows: [] } });

    const words = await screen.findByText('No replay yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountBestMoments({
      seed: { liveShows: [] },
      options: { whenEmpty: 'say' },
    });

    const words = await screen.findByText('No replay yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountBestMoments({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountBestMoments();

    expect(
      (await screen.findAllByText(liveShowMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountBestMoments({
    seed = {
      liveShows: liveShowMother.list(4, { status: 'ended', viewers: 7 }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ReplaysSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideReplaysFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(LiveShowRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(BestMomentsWidget);
    return repository;
  }
});
