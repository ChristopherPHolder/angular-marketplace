import type { Picture } from '@marketplace/core/media/util';
import type { ContentBlock } from '@marketplace/core/editor/util';
import type { GuideKind, GuideStatus } from './guide-options';

export interface GuideSection {
  readonly heading: string;
  readonly text: string;
}

/** One guide, whichever source it comes from. */
export interface Guide {
  /** With its source: `demo:12`. */
  readonly id: string;
  readonly status: GuideStatus;
  readonly title: string;
  readonly summary: string;
  readonly sections: readonly GuideSection[];
  readonly body?: readonly ContentBlock[];
  readonly cover?: Picture;
  readonly topic: string;
  readonly moreTopics?: readonly string[];
  readonly tags?: readonly string[];
  readonly kind: GuideKind;
  readonly authorName: string;
  /** In minutes. */
  readonly minutes: number;
  readonly startsAt?: string;
  readonly place?: string;
  readonly views: number;
  readonly publishedAt?: string;
}

/** What somebody fills in. Everything else is up to whoever keeps it. */
export type GuideDraft = Omit<
  Guide,
  'id' | 'views' | 'publishedAt' | 'status'
> & {
  /** Without it, a new one starts as `draft`. */
  readonly status?: GuideStatus;
};
