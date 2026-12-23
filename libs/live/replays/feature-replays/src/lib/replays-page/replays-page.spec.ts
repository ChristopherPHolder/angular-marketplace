import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { liveShowTitle } from '@marketplace/entities/live-show/model';
import {
  LiveShowRepositoryFake,
  liveShowMother,
} from '@marketplace/entities/live-show/testing';
import {
  ReplaysSeed,
  provideReplaysFakes,
} from '@marketplace/live/replays/testing';
import { ReplaysPage } from '../replays-page/replays-page';

describe(ReplaysPage, () => {
  it('shows what there is', async () => {
    const liveShows = liveShowMother.list(3, { status: 'ended' });
    await openPage({ liveShows });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Replays' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(liveShowTitle(liveShows[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      liveShows: [
        liveShowMother.build({
          id: 'demo:1',
          title: 'Lantern',
          status: 'ended',
        }),
        liveShowMother.build({
          id: 'demo:2',
          title: 'Compass',
          status: 'ended',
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
      { liveShows: liveShowMother.list(2, { status: 'ended' }) },
      '?q=xyzzy',
    );

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const liveShows = liveShowMother.list(1, { status: 'ended' });
    await openPage({ liveShows }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(LiveShowRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(liveShowTitle(liveShows[0]))).length,
    ).toBeGreaterThan(0);
  });

  async function openPage(seed: ReplaysSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideReplaysFakes(seed),
        provideRouter(
          [{ path: 'page', component: ReplaysPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(LiveShowRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
