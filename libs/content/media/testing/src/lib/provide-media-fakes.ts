import {
  EnvironmentProviders,
  Provider,
  inject,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
} from '@angular/core';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { provideMarket } from '@marketplace/core/configuration/testing';
import { provideNoLayouts } from '@marketplace/core/layout/testing';
import { provideUploadsFake } from '@marketplace/core/media/testing';
import { provideSignedInUser } from '@marketplace/core/session/testing';
import { provideTrackerFake } from '@marketplace/core/tracking/testing';
import { provideWidgetRegistryFake } from '@marketplace/core/widgets/testing';
import { Article } from '@marketplace/entities/article/model';
import {
  ArticleRepositoryFake,
  provideArticleRepositoryFake,
} from '@marketplace/entities/article/testing';
import { MediaAsset } from '@marketplace/entities/media-asset/model';
import {
  MediaAssetRepositoryFake,
  mediaAssetMother,
  provideMediaAssetRepositoryFake,
} from '@marketplace/entities/media-asset/testing';

export interface MediaSeed {
  readonly articles?: readonly Article[];
  readonly files?: readonly MediaAsset[];
}

/** An image that can be used, called `pier.jpg` unless a test says otherwise. */
export function image(changes: Partial<MediaAsset> = {}): MediaAsset {
  return mediaAssetMother.build({
    id: 'demo:1',
    name: 'pier.jpg',
    kind: 'image',
    status: 'ready',
    picture: { src: '/pier.jpg', alt: 'The pier', width: 1200, height: 800 },
    original: undefined,
    address: '/pier.jpg',
    alt: 'The pier',
    seconds: undefined,
    clipStart: undefined,
    clipEnd: undefined,
    folder: 'Products',
    tags: ['outdoor'],
    ...changes,
  });
}

export const film = (changes: Partial<MediaAsset> = {}): MediaAsset =>
  image({
    id: 'demo:9',
    name: 'tour.mp4',
    kind: 'video',
    address: '/tour.mp4',
    seconds: 24,
    ...changes,
  });

/** An editor in a market whose library lives in memory. */
export function provideMediaFakes(seed: MediaSeed = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ market: 'wheels', name: 'Wheels' }),
    provideSignedInUser({
      id: 'demo:7',
      name: 'Edda Editor',
      permissions: ['content.media.view', 'content.media.manage'],
    }),
    provideUploadsFake(),
    provideTrackerFake(),
    provideWidgetRegistryFake(),
    provideNoLayouts(),
    provideArticleRepositoryFake(),
    provideMediaAssetRepositoryFake(),
    provideEnvironmentInitializer(() => {
      inject(ArticleRepositoryFake).set(seed.articles ?? []);
      inject(MediaAssetRepositoryFake).set(
        seed.files ?? [
          image(),
          image({
            id: 'demo:2',
            name: 'boat.jpg',
            folder: 'Banners',
            alt: 'A boat',
          }),
          film(),
        ],
      );
    }),
  ]);
}

/** For a page that reads `:id` from its address. */
export function provideRouteId(id: string): Provider {
  return {
    provide: ActivatedRoute,
    useValue: {
      paramMap: of(convertToParamMap({ id })),
      queryParamMap: of(convertToParamMap({})),
    },
  };
}
