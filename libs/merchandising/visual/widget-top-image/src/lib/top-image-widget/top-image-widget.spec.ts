import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { provideApiClientFake } from '@marketplace/core/api/testing';
import { PlacedWidget, provideWidget } from '@marketplace/core/widgets/util';
import { mediaAssetTitle } from '@marketplace/entities/media-asset/model';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
} from '@marketplace/entities/media-asset/testing';
import {
  VisualSeed,
  provideVisualFakes,
} from '@marketplace/merchandising/visual/testing';
import { TopImageWidget } from '../top-image-widget/top-image-widget';

const mediaAsset = mediaAssetMother.build({ id: 'demo:1', status: 'ready' });

describe(TopImageWidget, () => {
  it('leads to all about it', async () => {
    mountTopImage();

    const link = await screen.findByRole('link', { name: 'Open the image' });
    await expect
      .poll(() => link.getAttribute('href'))
      .toBe('/wheels/undefined/demo:1');
  });

  it('disappears when there is nothing to show', async () => {
    mountTopImage({
      seed: { mediaAssets: [] },
      options: { whenEmpty: 'hide' },
    });

    const words = await screen.findByText('There are no pictures yet');
    await expect
      .poll(() => words.closest('[hidden]'))
      .toBeInstanceOf(HTMLElement);
  });

  it('says so instead where that helps', async () => {
    mountTopImage({ seed: { mediaAssets: [] } });

    const words = await screen.findByText('There are no pictures yet');
    expect(words.closest('[hidden]')).toBeNull();
  });

  it('can be tried again when loading failed', async () => {
    const repository = mountTopImage({ refusal: 503 });
    const again = await screen.findByRole('button', { name: 'Try again' });

    repository.refuse(undefined);
    await userEvent.click(again);

    await expect
      .poll(() => screen.queryByRole('button', { name: 'Try again' }))
      .toBeNull();
  });

  it('says what matters', async () => {
    mountTopImage();

    expect(
      (await screen.findAllByText(mediaAssetTitle(mediaAsset))).length,
    ).toBeGreaterThan(0);
  });

  function mountTopImage({
    seed = { mediaAssets: [mediaAsset] },
    refusal,
    ...placed
  }: Partial<PlacedWidget> & {
    readonly seed?: VisualSeed;
    readonly refusal?: number;
  } = {}) {
    TestBed.configureTestingModule({
      providers: [
        provideWidget(placed),
        provideVisualFakes(seed),
        provideRouter([{ path: '**', children: [] }]),
        provideApiClientFake(),
      ],
    });
    const repository = TestBed.inject(MediaAssetRepositoryFake);
    repository.refuse(refusal);
    TestBed.createComponent(TopImageWidget);
    return repository;
  }
});
