import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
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
import { PhotoCompliancePage } from '../photo-compliance-page/photo-compliance-page';

describe(PhotoCompliancePage, () => {
  it('shows the newest', async () => {
    openPage({ mediaAssets: [mediaAssetMother.build({ id: 'demo:3' })] });

    expect(
      (
        await screen.findAllByText(
          mediaAssetTitle(mediaAssetMother.build({ id: 'demo:3' })),
        )
      ).length,
    ).toBeGreaterThan(0);
  });

  it('counts what is in each state', async () => {
    openPage({
      mediaAssets: mediaAssetMother.list(3, { status: 'processing' }),
    });

    await expect
      .poll(() =>
        screen
          .getAllByText('Processing')
          .map((label) => label.closest('ds-stat')?.textContent)
          .join(' '),
      )
      .toContain('3');
  });

  it('says so when there is nothing yet', async () => {
    openPage({ mediaAssets: [] });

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
      (await screen.findAllByText(mediaAssetTitle(mediaAssetMother.list(5)[0])))
        .length,
    ).toBeGreaterThan(0);
  });

  it('leads on to the other pages', async () => {
    openPage();

    expect(
      (await screen.findByRole('link', { name: /Photo reviews/ })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/quality/photo-standards');
  });

  function openPage(seed: PhotoStandardsSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [
        providePhotoStandardsFakes(seed),
        provideApiClientFake(),
        provideRouter([]),
      ],
    });
    const fake = TestBed.inject(MediaAssetRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(PhotoCompliancePage);
    return fake;
  }
});
