import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideMarket } from '@marketplace/core/configuration/testing';
import type { Article } from '@marketplace/entities/article/model';
import {
  articleMother,
  provideArticleRepositoryFake,
} from '@marketplace/entities/article/testing';
import { provideMediaAssetRepositoryFake } from '@marketplace/entities/media-asset/testing';

/** Everything the parts of the press room need. Tell the repositories what there is. */
export function providePressFakes(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideMarket({ name: 'Tidewater' }),
    provideRouter([]),
    provideArticleRepositoryFake(),
    provideMediaAssetRepositoryFake(),
  ]);
}

/** A press release that is out. */
export const releaseWith = (changes: Partial<Article>): Article =>
  articleMother.build({
    kind: 'press-release',
    status: 'published',
    language: 'en',
    ...changes,
  });
