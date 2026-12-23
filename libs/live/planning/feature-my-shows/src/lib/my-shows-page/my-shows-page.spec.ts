import { TestBed } from '@angular/core/testing';
import {
  Router,
  provideRouter,
  withComponentInputBinding,
} from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { liveShowTitle } from '@marketplace/entities/live-show/model';
import {
  LiveShowRepositoryFake,
  liveShowMother,
} from '@marketplace/entities/live-show/testing';
import {
  PlanningSeed,
  providePlanningFakes,
} from '@marketplace/live/planning/testing';
import { MyShowsPage } from '../my-shows-page/my-shows-page';

describe(MyShowsPage, () => {
  it('shows what there is', async () => {
    const liveShows = liveShowMother.list(3, {});
    await openPage({ liveShows });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'My shows' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(liveShowTitle(liveShows[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      liveShows: [
        liveShowMother.build({ id: 'demo:1', title: 'Lantern' }),
        liveShowMother.build({ id: 'demo:2', title: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ liveShows: liveShowMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const liveShows = liveShowMother.list(1, {});
    await openPage({ liveShows }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(LiveShowRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(liveShowTitle(liveShows[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      liveShows: liveShowMother.list(2, { status: 'scheduled' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Cancel (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(LiveShowRepositoryFake)
          .getLiveShows()
          .map(({ status }) => status),
      )
      .toEqual(['cancelled', 'cancelled']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = liveShowMother.list(2);
    await openPage(
      {
        liveShows: [
          { ...first, status: 'scheduled' },
          { ...second, status: 'live' },
        ],
      },
      '?status=live',
    );

    expect(
      (await screen.findAllByText(liveShowTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(liveShowTitle(first))).toEqual([]);
  });

  async function openPage(seed: PlanningSeed, query = '', refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        providePlanningFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: MyShowsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(LiveShowRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
