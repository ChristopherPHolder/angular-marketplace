import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
} from '@marketplace/entities/media-asset/testing';
import {
  PhotoStandardsSeed,
  providePhotoStandardsFakes,
} from '@marketplace/quality/photo-standards/testing';
import { FailingPhotosWidget } from '../failing-photos-widget/failing-photos-widget';

describe(FailingPhotosWidget, () => {
  it('shows no more than the market wants', async () => {
    mountFailingPhotos({ options: { count: 2 } });

    // The list has an order of its own, so any two of them may be the ones shown.
    const names = [...new Set(mediaAssetMother.list(4).map((one) => one.name))];
    const shown = () =>
      names.filter((name) => screen.queryAllByText(name).length).length;
    await expect.poll(shown).toBeGreaterThan(0);
    expect(shown()).toBeLessThanOrEqual(2);
  });

  it('leaves the heading to a tab around it', async () => {
    mountFailingPhotos({ label: 'In a tab' });

    await screen.findAllByText(mediaAssetMother.list(1)[0].name);
    expect(
      screen.queryByRole('heading', { name: 'Failing photos' }),
    ).toBeNull();
  });

  it('disappears when there is nothing to show', async () => {
    mountFailingPhotos({
      seed: { mediaAssets: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('Every photo passes');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountFailingPhotos({ seed: { mediaAssets: [] } });

    const words = await screen.findByText('Every photo passes');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountFailingPhotos({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountFailingPhotos();

    expect(
      (await screen.findAllByText(mediaAssetMother.list(1)[0].name)).length,
    ).toBeGreaterThan(0);
  });

  function mountFailingPhotos({
    seed = {
      mediaAssets: mediaAssetMother.list(4, {
        status: 'rejected',
        uploadedAt: '2026-03-02T10:00:00Z',
      }),
    },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: PhotoStandardsSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        providePhotoStandardsFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MediaAssetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(FailingPhotosWidget);
    return repository;
  }
});
