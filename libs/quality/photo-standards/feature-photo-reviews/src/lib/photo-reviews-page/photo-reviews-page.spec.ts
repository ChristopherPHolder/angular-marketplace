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
import { mediaAssetTitle } from '@marketplace/entities/media-asset/model';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
} from '@marketplace/entities/media-asset/testing';
import {
  PhotoStandardsSeed,
  providePhotoStandardsFakes,
} from '@marketplace/quality/photo-standards/testing';
import { PhotoReviewsPage } from '../photo-reviews-page/photo-reviews-page';

describe(PhotoReviewsPage, () => {
  it('shows what there is', async () => {
    const mediaAssets = mediaAssetMother.list(3, {});
    await openPage({ mediaAssets });

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Photo reviews' }),
    ).toBeInstanceOf(HTMLElement);
    expect(
      (await screen.findAllByText(mediaAssetTitle(mediaAssets[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('finds by words, and keeps them in the address', async () => {
    await openPage({
      mediaAssets: [
        mediaAssetMother.build({ id: 'demo:1', name: 'Lantern' }),
        mediaAssetMother.build({ id: 'demo:2', name: 'Compass' }),
      ],
    });
    await screen.findAllByText('Compass');

    await userEvent.type(screen.getByRole('searchbox'), 'lantern{Enter}');

    await expect.poll(() => screen.queryAllByText('Compass')).toEqual([]);
    expect((await screen.findAllByText('Lantern')).length).toBeGreaterThan(0);
    expect(TestBed.inject(Router).url).toContain('q=lantern');
  });

  it('says so when nothing fits, and shows everything again', async () => {
    await openPage({ mediaAssets: mediaAssetMother.list(2, {}) }, '?q=xyzzy');

    await userEvent.click(
      await screen.findByRole('button', { name: 'Show everything' }),
    );

    await expect.poll(() => screen.queryByText('Nothing fits')).toBeNull();
    expect(TestBed.inject(Router).url).not.toContain('q=');
  });

  it('can be tried again when it fails', async () => {
    const mediaAssets = mediaAssetMother.list(1, {});
    await openPage({ mediaAssets }, '', 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    TestBed.inject(MediaAssetRepositoryFake).refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(mediaAssetTitle(mediaAssets[0]))).length,
    ).toBeGreaterThan(0);
  });

  it('does the same with several at once', async () => {
    await openPage({
      mediaAssets: mediaAssetMother.list(2, { status: 'processing' }),
    });

    await userEvent.click(
      await screen.findByRole('checkbox', { name: 'Choose all on this page' }),
    );
    await userEvent.click(
      await screen.findByRole('button', { name: 'Ready for pickup (2)' }),
    );

    await expect
      .poll(() =>
        TestBed.inject(MediaAssetRepositoryFake)
          .getMediaAssets()
          .map(({ status }) => status),
      )
      .toEqual(['ready', 'ready']);
  });

  it('starts with the filters from the address', async () => {
    const [first, second] = mediaAssetMother.list(2);
    await openPage(
      {
        mediaAssets: [
          { ...first, status: 'processing' },
          { ...second, status: 'ready' },
        ],
      },
      '?status=ready',
    );

    expect(
      (await screen.findAllByText(mediaAssetTitle(second))).length,
    ).toBeGreaterThan(0);
    expect(screen.queryAllByText(mediaAssetTitle(first))).toEqual([]);
  });

  async function openPage(
    seed: PhotoStandardsSeed,
    query = '',
    refusal?: number,
  ) {
    TestBed.configureTestingModule({
      providers: [
        providePhotoStandardsFakes(seed),
        provideApiClientFake(),
        provideRouter(
          [{ path: 'page', component: PhotoReviewsPage }],
          withComponentInputBinding(),
        ),
      ],
    });
    TestBed.inject(MediaAssetRepositoryFake).refuse(refusal);
    await RouterTestingHarness.create(`/page${query}`);
  }
});
