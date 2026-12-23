import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { liveShowTitle } from '@marketplace/entities/live-show/model';
import {
  LiveShowRepositoryFake,
  liveShowMother,
} from '@marketplace/entities/live-show/testing';
import { RoomSeed, provideRoomFakes } from '@marketplace/live/room/testing';
import { WatchAShowPage } from '../watch-a-show-page/watch-a-show-page';

describe(WatchAShowPage, () => {
  it('shows the newest', async () => {
    openPage({ liveShows: [liveShowMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          liveShowTitle(liveShowMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({ liveShows: liveShowMother.list(3, { status: 'scheduled' }) });

    await expect
      .poll(() =>
        screen
          .getAllByText('Announced')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ liveShows: [] });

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
      (await screen.findAllByText(liveShowTitle(liveShowMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  function openPage(seed: RoomSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideRoomFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(LiveShowRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(WatchAShowPage);
    return fake;
  }
});
