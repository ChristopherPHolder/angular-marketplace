import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { liveShowTitle } from '@marketplace/entities/live-show/model';
import {
  LiveShowRepositoryFake,
  liveShowMother,
} from '@marketplace/entities/live-show/testing';
import {
  ControlRoomSeed,
  provideControlRoomFakes,
} from '@marketplace/live/control-room/testing';
import { ControlRoomPage } from '../control-room-page/control-room-page';

describe(ControlRoomPage, () => {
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

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Camera check/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/live/control-room/camera-check');
  });

  function openPage(seed: ControlRoomSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        provideControlRoomFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(LiveShowRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(ControlRoomPage);
    return fake;
  }
});
