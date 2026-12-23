import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { mediaAssetTitle } from '@marketplace/entities/media-asset/model';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
} from '@marketplace/entities/media-asset/testing';
import {
  BrandKitSeed,
  provideBrandKitFakes,
} from '@marketplace/marketing/brand-kit/testing';
import { BrandKitPage } from '../brand-kit-page/brand-kit-page';

/** One that belongs on this page. */
const ONE = mediaAssetMother.build({ id: 'demo:3', folder: 'brand' });

describe(BrandKitPage, () => {
  it('shows the newest', async () => {
    openPage({ mediaAssets: [ONE] });

    expect(
      (await screen.findAllByText(mediaAssetTitle(ONE))).length,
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
    const fake = openPage({ mediaAssets: [ONE] }, 503);
    const again = await screen.findByRole('button', { name: 'Try again' });

    fake.refuse(undefined);
    await userEvent.click(again);

    expect(
      (await screen.findAllByText(mediaAssetTitle(ONE))).length,
    ).toBeGreaterThan(0);
  });

  it('says what is good to know', async () => {
    openPage();

    expect(
      await screen.findByRole('heading', { name: 'Use these' }),
    ).toBeInstanceOf(HTMLElement);
  });

  function openPage(seed: BrandKitSeed = {}, refusal?: number) {
    TestBed.configureTestingModule({
      providers: [provideBrandKitFakes(seed), provideRouter([])],
    });
    const fake = TestBed.inject(MediaAssetRepositoryFake);
    fake.refuse(refusal);
    TestBed.createComponent(BrandKitPage);
    return fake;
  }
});
