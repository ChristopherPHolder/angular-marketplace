import { ourWord } from '@marketplace/core/sources/util';
import {
  Article,
  ArticleInput,
  fromOwnId,
  fromLocalized,
  toLocalized,
  fromAddress,
  toAddress,
} from '@marketplace/sources/content-system/connection';
import type { Guide, GuideDraft } from '@marketplace/entities/guide/model';

/** What they call it. */
const STATUS_WORDS: Readonly<Record<Guide['status'], string>> = {
  draft: 'draft',
  published: 'live',
  archived: 'archived',
};
const KIND_WORDS: Readonly<Record<Guide['kind'], string>> = {
  article: 'article',
  checklist: 'checklist',
  video: 'video',
  event: 'event',
};

/** Something to read, watch or go to. As a guide of ours. */
export function toGuide(article: Article): Guide {
  return {
    id: fromOwnId(article.id),
    status: ourWord(STATUS_WORDS, article.status, 'draft'),
    title: fromLocalized(article.headline),
    summary: fromLocalized(article.teaser),
    sections: article.blocks.map((one) => ({
      heading: one.heading,
      text: one.body,
    })),
    cover:
      article.heroImage === null ? undefined : fromAddress(article.heroImage),
    topic: article.channel,
    kind: ourWord(KIND_WORDS, article.contentType, 'article'),
    authorName: article.byline,
    minutes: article.readingTime,
    startsAt: article.eventDate ?? undefined,
    place: article.venue ?? undefined,
    views: article.pageViews,
    publishedAt: article.publishDate ?? undefined,
  };
}

export function fromGuide(guide: GuideDraft): ArticleInput {
  return {
    status: STATUS_WORDS[guide.status ?? 'draft'],
    headline: toLocalized(guide.title),
    teaser: toLocalized(guide.summary),
    blocks: guide.sections.map((one) => ({
      heading: one.heading,
      body: one.text,
    })),
    heroImage: guide.cover === undefined ? null : toAddress(guide.cover),
    channel: guide.topic,
    contentType: KIND_WORDS[guide.kind],
    byline: guide.authorName,
    readingTime: guide.minutes,
    eventDate: guide.startsAt ?? null,
    venue: guide.place ?? null,
  };
}
