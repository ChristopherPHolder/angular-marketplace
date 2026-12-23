import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LiveShowRepositoryFake,
  liveShowMother,
} from '@marketplace/entities/live-show/testing';
import { HomeSeed, provideHomeFakes } from '@marketplace/live/home/testing';
import { LiveNowWidget } from '../live-now-widget/live-now-widget';

describe(LiveNowWidget, () => {
  it('shows no more than the market wants', async () => {
    mountLiveNow({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(liveShowMother.list(4).map((one) => one.title))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountLiveNow({ label: 'In a tab' });

    await screen.findAllByText(liveShowMother.list(1)[0].title);
    expect(screen.queryByRole('heading', { name: 'Live now' })).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountLiveNow({ seed: { liveShows: [] } });

    const words = await screen.findByText('No show is on');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountLiveNow({ seed: { liveShows: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('No show is on');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountLiveNow({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountLiveNow();

    expect(
      (await screen.findAllByText(liveShowMother.list(1)[0].title)).length,
    ).toBeGreaterThan(0);
  });

  function mountLiveNow({
    seed = {
      liveShows: liveShowMother.list(4, {
        status: 'live',
        startsAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: HomeSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideHomeFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(LiveShowRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(LiveNowWidget);
    return repository;
  }
});
