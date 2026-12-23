import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { WidgetPlacement } from '@marketplace/core/configuration/util';
import { emptyBlock } from '@marketplace/core/editor/util';
import { provideWidgetChoiceFake } from '@marketplace/core/widgets/testing';
import { Article } from '@marketplace/entities/article/model';
import {
  ArticleSeed,
  article,
  provideArticleFakes,
} from '@marketplace/content/articles/testing';

/** What somebody gets when they choose a widget in a test. */
export const CHOSEN_WIDGET: WidgetPlacement = {
  widget: 'discovery/home/newest-listings',
};

/** A page with two sections that nobody has published yet, unless a test says otherwise. */
export function contentPage(changes: Partial<Article> = {}): Article {
  return article({
    kind: 'page',
    title: 'About us',
    slug: 'about-us',
    summary: 'Two people and a van.',
    body: [
      emptyBlock('section', 'b1'),
      { ...emptyBlock('heading', 'b2'), title: 'How it began' },
      { ...emptyBlock('section', 'b3'), ground: 'soft' },
      { ...emptyBlock('quote', 'b4'), quote: 'They are great!', by: 'Mum' },
    ],
    ...changes,
  });
}

/** Somebody who builds pages, with one page unless a test wants others. */
export function providePageBuilderFakes(
  seed: ArticleSeed = {},
): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideArticleFakes({
      articles: [contentPage()],
      permissions: ['content.page-builder.view', 'content.page-builder.manage'],
      ...seed,
    }),
    provideWidgetChoiceFake(CHOSEN_WIDGET),
  ]);
}
