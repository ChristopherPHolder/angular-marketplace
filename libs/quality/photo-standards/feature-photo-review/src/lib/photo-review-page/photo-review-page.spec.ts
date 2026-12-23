import { TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  convertToParamMap,
  provideRouter,
} from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { of } from 'rxjs';
import { provideActionsFake } from '@marketplace/core/actions/testing';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import {
  MediaAssetStatus,
  mediaAssetTitle,
} from '@marketplace/entities/media-asset/model';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
} from '@marketplace/entities/media-asset/testing';
import { providePhotoStandardsFakes } from '@marketplace/quality/photo-standards/testing';
import { PhotoReviewPage } from '../photo-review-page/photo-review-page';

describe(PhotoReviewPage, () => {
  it('shows the one from the address', async () => {
    openPage();

    expect(
      (await screen.findAllByText(mediaAssetTitle(ONE))).length,
    ).toBeGreaterThan(0);
    await expect.poll(() => document.title).toContain(mediaAssetTitle(ONE));
  });

  it('says so when it is gone', async () => {
    openPage({ id: 'demo:404' });

    expect(await screen.findByText('This isn’t here any more')).toBeInstanceOf(
      HTMLElement,
    );
  });

  it('can be tried again when it fails', async () => {
    const fake = openPage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(mediaAssetTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('takes the next step', async () => {
    const fake = openPage({ status: 'processing' });

    await userEvent.click(
      await screen.findByRole('button', { name: 'Ready for pickup' }),
    );

    await expect
      .poll(() => fake.getMediaAssets())
      .toMatchObject([{ status: 'ready' }]);
  });

  const ONE = mediaAssetMother.build({ id: 'demo:4' });

  function openPage({
    id = ONE.id,
    refusal,
    status = ONE.status,
  }: {
    readonly id?: string;
    readonly refusal?: number;
    readonly status?: MediaAssetStatus;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        providePhotoStandardsFakes({ mediaAssets: [{ ...ONE, status }] }),
        provideApiClientFake(),
        provideActionsFake(),
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id })) },
        },
      ],
    });
    const fake = TestBed.inject(MediaAssetRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(PhotoReviewPage);
    return fake;
  }
});
