import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  LiveShowRepositoryFake,
  liveShowMother,
} from '@marketplace/entities/live-show/testing';
import { ShowsSeed, provideShowsFakes } from '@marketplace/live/shows/testing';
import { NextShowWidget } from '../next-show-widget/next-show-widget';

describe(NextShowWidget, () => {
  it('counts down to the next one', async () => {
    mountNextShow();

    expect(await screen.findByRole('timer')).toBeInstanceOf(HTMLElement);
  });

  it('says when nothing is coming', async () => {
    mountNextShow({ seed: { liveShows: [] }, options: { whenEmpty: 'say' } });

    expect(await screen.findByText('No show is planned')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('disappears when there is nothing to show', async () => {
    mountNextShow({ seed: { liveShows: [] } });

    const words = await screen.findByText('No show is planned');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountNextShow({ seed: { liveShows: [] }, options: { whenEmpty: 'say' } });

    const words = await screen.findByText('No show is planned');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountNextShow({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  function mountNextShow({
    seed = {
      liveShows: [
        liveShowMother.build({
          id: 'demo:1',
          status: 'scheduled',
          startsAt: '2030-05-04T10:00:00Z',
        }),
      ],
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: ShowsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideShowsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
      ],
    });
    const repository = TestBed.inject(LiveShowRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(NextShowWidget);
    return repository;
  }
});
