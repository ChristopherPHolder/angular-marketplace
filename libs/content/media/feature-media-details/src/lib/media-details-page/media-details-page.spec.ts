import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import {
  MediaSeed,
  film,
  image,
  provideMediaFakes,
  provideRouteId,
} from '@marketplace/content/media/testing';
import { articleMother } from '@marketplace/entities/article/testing';
import { MediaAssetRepositoryFake } from '@marketplace/entities/media-asset/testing';
import { screen } from '@testing-library/dom';
import { userEvent } from '@testing-library/user-event';
import { MediaDetailsPage } from './media-details-page';

const press = async (name: string) =>
  userEvent.click(await screen.findByRole('button', { name }));

describe(MediaDetailsPage, () => {
  it('describes a picture for everybody who shows it', async () => {
    const fake = openPage({ files: [image({ alt: undefined })] });
    const description = await screen.findByLabelText('Description');
    expect(
      screen.getByText('Without it, some people get nothing.'),
    ).toBeInstanceOf(HTMLElement);

    await userEvent.type(description, 'A pier in the fog');
    await press('Save');

    await expect
      .poll(() => fake.getMediaAssets()[0])
      .toMatchObject({
        alt: 'A pier in the fog',
        picture: { alt: 'A pier in the fog', src: '/pier.jpg' },
      });
  });

  it('goes back to the first picture', async () => {
    const original = { src: '/first.jpg', alt: '', width: 4, height: 3 };
    const fake = openPage({ files: [image({ original })] });

    await press('Back to the first picture');

    await expect.poll(() => fake.getMediaAssets()[0].picture).toEqual(original);
    await expect
      .poll(() => screen.queryByRole('button', { name: /first picture/ }))
      .toBeNull();
  });

  it('keeps what an article shows', async () => {
    openPage({
      files: [image()],
      articles: [
        articleMother.build({ title: 'Harbours', picture: image().picture }),
        articleMother.build({ title: 'Boats', picture: undefined }),
      ],
    });

    expect(
      await screen.findByRole('link', { name: 'Harbours' }),
    ).toBeInstanceOf(HTMLElement);
    expect(screen.queryByRole('link', { name: 'Boats' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Remove' })).toHaveProperty(
      'disabled',
      true,
    );
  });

  it('removes a file only after asking', async () => {
    const fake = openPage({ files: [film()] }, 'demo:9');

    await press('Remove');
    expect(fake.getMediaAssets()).toHaveLength(1);
    await press('Really remove it');

    await expect.poll(() => fake.getMediaAssets()).toEqual([]);
    await expect
      .poll(() => TestBed.inject(Router).url)
      .toBe('/wheels/content/media');
  });

  it('offers to cut a film', async () => {
    openPage({ files: [film()] }, 'demo:9');

    expect(
      (await screen.findByRole('link', { name: 'Cut the film' })).getAttribute(
        'href',
      ),
    ).toBe('/wheels/content/media/video-trimmer/demo:9');
  });

  @Component({ template: '' })
  class Elsewhere {}

  function openPage(seed: MediaSeed, id = 'demo:1') {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: '**', component: Elsewhere }]),
        provideRouteId(id),
        provideMediaFakes(seed),
      ],
    });
    TestBed.createComponent(MediaDetailsPage);
    return TestBed.inject(MediaAssetRepositoryFake);
  }
});
